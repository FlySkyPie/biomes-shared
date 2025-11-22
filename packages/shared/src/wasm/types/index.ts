import type { AnimaModule } from "../wasm/types/anima";
import type { BiomesModule } from "../wasm/types/biomes";
import type { BufferModule } from "../wasm/types/buffer";
import type { CullingModule } from "../wasm/types/culling";
import type { GaiaModule } from "../wasm/types/gaia";
import type { GaloisModule } from "../wasm/types/galois";
import type { MappingModule } from "../wasm/types/mapping";
import type { ShardsModule } from "../wasm/types/shards";
import type { TensorsModule } from "../wasm/types/tensors";
import type { VoxelsModule } from "../wasm/types/voxels";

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
