import type { Entity } from "@flyskypie/biomes-ecs";

import { zEntity } from "../src/ecs/zod";
import type { BiomesId } from "../src/ids";
import { zrpcWebDeserialize } from "../src/zrpc/serde";

let nextId = 1 as BiomesId;

export function generateTestId() {
  return nextId++ as BiomesId;
}

export function importEntity(...data: string[]): Entity {
  return zrpcWebDeserialize(data.join(""), zEntity).entity;
}
