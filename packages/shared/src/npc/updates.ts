import type { AsDelta, Npc } from "@flyskypie/biomes-ecs";
import type { AnyEvent } from "@flyskypie/biomes-ecs";

export class TickUpdates {
  constructor(
    public readonly state: ReadonlyArray<AsDelta<Npc>> = [],
    public readonly events: ReadonlyArray<AnyEvent> = []
  ) {}

  merge(other?: TickUpdates): TickUpdates {
    if (!other) {
      return this;
    }
    return new TickUpdates(
      [...this.state, ...other.state],
      [...this.events, ...other.events]
    );
  }
}
