import type { AnimaModule } from "./anima";
import type { BiomesModule } from "./biomes";
import type { BufferModule } from "./buffer";
import type { CullingModule } from "./culling";
import type { GaiaModule } from "./gaia";
import type { GaloisModule } from "./galois";
import type { MappingModule } from "./mapping";
import type { ShardsModule } from "./shards";
import type { TensorsModule } from "./tensors";
import type { VoxelsModule } from "./voxels";

export type VoxelooModule = AnimaModule &
  BiomesModule &
  BufferModule &
  CullingModule &
  GaiaModule &
  GaloisModule &
  ShardsModule &
  MappingModule &
  TensorsModule &
  VoxelsModule;
