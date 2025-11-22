import type { TerrainID } from "../asset_defs/terrain";
import { scanGroupTensor, terrainIdForTensorEntry } from "../game/group";
import type { GroupTensor } from "../wasm/types/galois";

export function groupTensorValueCounts(tensor: GroupTensor) {
  const map = new Map<TerrainID, number>();
  for (const { tensorEntry } of scanGroupTensor(tensor)) {
    const tensorTerrainId = terrainIdForTensorEntry(tensorEntry);
    map.set(tensorTerrainId, 1 + (map.get(tensorTerrainId) || 0));
  }
  return map;
}
