import type { TerrainID } from "../../asset_defs/terrain";
import type { CPPVector } from "./biomes";
import type { Vec3i } from "./common";
import type { TerrainTensor } from "./galois";

export interface SurfacePoint {
  position: Vec3i;
  terrainId: TerrainID;
}

export type SurfacePointVector = CPPVector<SurfacePoint>;

export interface AnimaModule {
  // Terrain feature extraction.
  findSurfaces(map: TerrainTensor): SurfacePointVector;
}
