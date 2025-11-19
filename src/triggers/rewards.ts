import { itemBagToString, stringToItemBag } from "../game/items_serde";
import type { ItemBag } from "../game/types";
import type { StoredRewards } from "../triggers/base_schema";
import type { CustomSerializedType } from "../zrpc/custom_types";

export class Rewards implements CustomSerializedType<Rewards> {
  constructor(public items?: ItemBag) {}

  prepareForZrpc() {
    return serializeRewards(this);
  }
}

export function deserializeRewards(stored: StoredRewards): Rewards {
  return new Rewards(stored.items ? stringToItemBag(stored.items) : undefined);
}

export function serializeRewards(rewards: Rewards): StoredRewards {
  return {
    items:
      rewards.items && rewards.items.size > 0
        ? itemBagToString(rewards.items)
        : undefined,
  };
}
