import { BikkieIds } from "../bikkie/ids";
import { type ReadonlyWorldMetadata } from "@flyskypie/biomes-ecs";
import {
  CollideableSelector,
  NpcSelector,
  PlayerSelector,
} from "@flyskypie/biomes-ecs";
import { SpatialIndex } from "../ecs/spatial/spatial_index";
import type { Table } from "../ecs/table";
import type { IndexedEcsResourcePaths } from "../game/ecs_indexed_resources";
import type { EcsResourcePaths } from "../game/ecs_resources";
import type { PhysicsResourcePaths } from "../game/resources/physics";
import type { TerrainResourcePaths } from "../game/resources/terrain";
import type { WaterResourcePaths } from "../game/resources/water";
import type { TypedResources } from "../resources/types";
import type { VoxelooModule } from "../wasm/types";

export type NpcTickResourcePaths = TerrainResourcePaths &
  PhysicsResourcePaths &
  EcsResourcePaths &
  WaterResourcePaths &
  IndexedEcsResourcePaths;

export function getMuckerWardIndexConfig() {
  return {
    mucker_ward_selector: new SpatialIndex(
      (e) => e?.placeable_component?.item_id === BikkieIds.muckerWard
    ),
    quest_giver_selector: new SpatialIndex((e) => !!e.quest_giver),
  };
}

export type MuckerWardIndexConfig = ReturnType<typeof getMuckerWardIndexConfig>;

function getNpcTickContextIndexConfig() {
  return {
    ...CollideableSelector.createIndexFor.spatial(),
    ...PlayerSelector.createIndexFor.spatial(),
    ...NpcSelector.createIndexFor.spatial(),
    ...getMuckerWardIndexConfig(),
  };
}
export type NpcTickContextMetaIndex = ReturnType<
  typeof getNpcTickContextIndexConfig
>;

export interface Environment {
  table: NpcTickerTable;
  resources: TypedResources<NpcTickResourcePaths>;
  ecsMetaIndex: NpcTickContextMetaIndex;
  worldMetadata: ReadonlyWorldMetadata;
  voxeloo: VoxelooModule;
}

type NpcTickerMetaIndex = NpcTickContextMetaIndex;
export type NpcTickerTable = Table<NpcTickerMetaIndex>;
