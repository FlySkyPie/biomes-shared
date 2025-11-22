import type { TerrainID } from "../asset_defs/terrain";
import type { CPPVector } from "../wasm/types/biomes";
import type { Vec3i } from "../wasm/types/common";
import type { TerrainTensor } from "../wasm/types/galois";

export interface SurfacePoint {
  position: Vec3i;
  terrainId: TerrainID;
}

export type SurfacePointVector = CPPVector<SurfacePoint>;

export interface AnimaModule {
  // Terrain feature extraction.
  findSurfaces(map: TerrainTensor): SurfacePointVector;
}
