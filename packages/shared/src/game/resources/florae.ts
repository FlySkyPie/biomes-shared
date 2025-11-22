import { resolveAssetUrl } from "@/galois/interface/asset_paths";

import { makeDisposable } from "../../disposable";
import { addTensorWithBoundaryHash } from "../resources/tensor_boundary_hashes";
import type { TerrainResourcePaths } from "../resources/terrain";
import type * as Shards from "../shard";
import type { BiomesResourcesBuilder } from "../../resources/biomes";
import type { PathDef } from "../../resources/path_map";
import type {
  TypedResourceDeps,
  TypedResources,
} from "../../resources/types";
import { jsonFetch } from "../../util/fetch_helpers";
import type { Optional } from "../../util/type_helpers";
import { Tensor } from "../../wasm/tensors";
import type { VoxelooModule } from "../../wasm/types";
import type { FloraIndex } from "../../wasm/types/galois";

import type { TensorBoundaryHashes } from "../../wasm/types/tensors";

interface FloraOnlyResourcePaths {
  "/terrain/flora/index": PathDef<[], FloraIndex>;
  "/terrain/flora/tensor": PathDef<[Shards.ShardId], Optional<Tensor<"U32">>>;
  "/terrain/flora/tensor/boundary_hashes": PathDef<
    [Shards.ShardId],
    Promise<Optional<TensorBoundaryHashes>>
  >;
}

export type FloraResourcePaths = FloraOnlyResourcePaths & TerrainResourcePaths;
export type FloraResourceDeps = TypedResourceDeps<FloraResourcePaths>;

export type FloraResources = TypedResources<FloraResourcePaths>;
type FloraResourcesBuilder = BiomesResourcesBuilder<FloraResourcePaths>;

export async function loadFloraIndex(voxeloo: VoxelooModule) {
  const config = await jsonFetch<{ index: string }>(
    resolveAssetUrl("indices/florae")
  );

  const ret = new voxeloo.FloraIndex();
  ret.load(config.index);
  return ret;
}

function genFloraTensor(
  voxeloo: VoxelooModule,
  deps: FloraResourceDeps,
  shardId: Shards.ShardId
) {
  const tensor = deps.get("/terrain/tensor", shardId);
  if (!tensor) {
    return;
  }

  const ret = new Tensor(voxeloo, voxeloo.toFloraTensor(tensor.cpp));
  return makeDisposable(ret, () => {
    ret.delete();
  });
}

export async function addSharedFloraResources(
  voxeloo: VoxelooModule,
  builder: FloraResourcesBuilder
) {
  addTensorWithBoundaryHash(builder, "/terrain/flora/tensor", (deps, shard) =>
    genFloraTensor(voxeloo, deps, shard)
  );
  // We load the flora index up front.
  builder.addGlobal("/terrain/flora/index", await loadFloraIndex(voxeloo));
}
