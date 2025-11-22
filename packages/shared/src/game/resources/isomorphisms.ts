import { resolveAssetUrl } from "@/galois/interface/asset_paths";
import { EAGER_EXPIRATION_MS } from "../../constants";
import { using } from "../../deletable";
import { makeDisposable } from "../../disposable";
import { addTensorWithBoundaryHash } from "../../game/resources/tensor_boundary_hashes";
import type { TerrainResourcePaths } from "../../game/resources/terrain";
import * as Shards from "../../game/shard";
import { timeCode } from "../../metrics/performance_timing";
import type { BiomesResourcesBuilder } from "../../resources/biomes";
import type { PathDef } from "../../resources/path_map";
import type {
  TypedResourceDeps,
  TypedResources,
} from "../../resources/types";
import { jsonFetch } from "../../util/fetch_helpers";
import type { Optional } from "../../util/type_helpers";
import { loadBlockWrapper } from "../../wasm/biomes";
import { Tensor } from "../../wasm/tensors";
import type { VoxelooModule } from "../../wasm/types";
import type { ShapeIndex } from "../../wasm/types/galois";
import type { TensorBoundaryHashes } from "../../wasm/types/tensors";

interface IsomorphismOnlyResourcePaths {
  "/terrain/isomorphisms": PathDef<[Shards.ShardId], Tensor<"U32">>;
  "/terrain/isomorphisms/boundary_hashes": PathDef<
    [Shards.ShardId],
    Promise<Optional<TensorBoundaryHashes>>
  >;
  "/terrain/isomorphisms/dense": PathDef<[Shards.ShardId], Tensor<"U32">>;
  "/terrain/isomorphisms/dense/boundary_hashes": PathDef<
    [Shards.ShardId],
    Promise<Optional<TensorBoundaryHashes>>
  >;
  "/terrain/shape/index": PathDef<[], ShapeIndex>;
}

export type IsomorphismResourcePaths = IsomorphismOnlyResourcePaths &
  TerrainResourcePaths;
export type IsomorphismResourceDeps =
  TypedResourceDeps<IsomorphismResourcePaths>;

export async function loadShapeIndex(voxeloo: VoxelooModule) {
  const config = await jsonFetch<{ index: string }>(
    resolveAssetUrl("indices/shapes")
  );

  const ret = new voxeloo.ShapeIndex();
  ret.load(config.index);
  return ret;
}

function genIsomorphisms(
  voxeloo: VoxelooModule,
  deps: IsomorphismResourceDeps,
  shardId: Shards.ShardId
) {
  return using(new voxeloo.SparseBlock_U32(), (shapes) => {
    const shard = deps.get("/ecs/terrain", shardId);
    if (shard) {
      loadBlockWrapper(voxeloo, shapes, shard.shard_shapes);
    }

    const eagerShapes = deps.get("/terrain/eager_shapes", shardId);
    const time = Date.now();
    for (const shape of eagerShapes.shapes) {
      if (time < shape.createdAt + EAGER_EXPIRATION_MS) {
        if (shape.isomorphism !== undefined) {
          shapes.set(...shape.position, shape.isomorphism);
        } else {
          shapes.del(...shape.position);
        }
      }
    }

    const isomorphisms = new Tensor(
      voxeloo,
      voxeloo.toIsomorphismTensor(shapes)
    );
    return makeDisposable(isomorphisms, () => {
      isomorphisms.delete();
    });
  });
}

// Shapes are stored sparsely, ignoring full blocks. This tensor is dense, with
// every block having a shape.
function genDenseIsomorphisms(
  voxeloo: VoxelooModule,
  deps: IsomorphismResourceDeps,
  shardId: Shards.ShardId
) {
  const terrain = deps.get("/terrain/tensor", shardId);
  const sparseIsomorphisms = deps.get("/terrain/isomorphisms", shardId);

  const denseIsomorphisms = (() => {
    if (!terrain || terrain.zero()) {
      return Tensor.make(voxeloo, Shards.SHARD_SHAPE, "U32");
    } else {
      return timeCode("glass:toDenseIsomorphismTensor", () => {
        return new Tensor(
          voxeloo,
          voxeloo.toDenseIsomorphismTensor(terrain.cpp, sparseIsomorphisms.cpp)
        );
      });
    }
  })();

  return makeDisposable(denseIsomorphisms, () => {
    denseIsomorphisms.delete();
  });
}

export type IsomorphismResources = TypedResources<IsomorphismResourcePaths>;
type IsomorphismResourceBuilder =
  BiomesResourcesBuilder<IsomorphismResourcePaths>;

export async function addSharedIsomorphismResources(
  voxeloo: VoxelooModule,
  builder: IsomorphismResourceBuilder
) {
  addTensorWithBoundaryHash(builder, "/terrain/isomorphisms", (deps, shard) =>
    genIsomorphisms(voxeloo, deps, shard)
  );
  addTensorWithBoundaryHash(
    builder,
    "/terrain/isomorphisms/dense",
    (deps, shard) => genDenseIsomorphisms(voxeloo, deps, shard)
  );
  builder.addGlobal("/terrain/shape/index", await loadShapeIndex(voxeloo));
}
