import type { WearableSlot } from "../bikkie/ids";
import { BikkieIds, WEARABLE_SLOTS } from "../bikkie/ids";
import type { Biscuit } from "../bikkie/schema/attributes";
import type { Item } from "@flyskypie/biomes-ecs";
import { lazy } from "../util/lazy";

const WEARABLE_ATTRIBUTE = lazy(
  () =>
    new Map<WearableSlot, keyof Biscuit>([
      [BikkieIds.hat, "wearAsHat"],
      [BikkieIds.outerwear, "wearAsOuterwear"],
      [BikkieIds.top, "wearAsTop"],
      [BikkieIds.bottoms, "wearAsBottoms"],
      [BikkieIds.feet, "wearOnFeet"],
      [BikkieIds.hair, "wearAsHair"],
      [BikkieIds.face, "wearOnFace"],
      [BikkieIds.ears, "wearOnEars"],
      [BikkieIds.neck, "wearOnNeck"],
      [BikkieIds.hands, "wearOnHands"],
    ])
);

export function findItemEquippableSlot(
  item?: Item,
  slots?: WearableSlot[]
): WearableSlot | undefined {
  if (!item) {
    return;
  }
  for (const slot of slots ?? WEARABLE_SLOTS) {
    if (item[WEARABLE_ATTRIBUTE().get(slot)!]) {
      return slot;
    }
  }
}
