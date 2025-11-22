import { describe, it, } from 'vitest'

import type { Reflect } from "../../src/asset_defs/shapes";
import { rotatePositionWithinBox } from "../../src/game/group";
import type { Vec3 } from "../../src/math/types";
import assert from "assert";

describe("Group Transform", () => {
  it(`rotatePositionWithinBox`, () => {
    const box: Vec3 = [2, 1, 3];
    const reflect: Reflect = [0, 0, 0];
    assert.deepEqual(
      rotatePositionWithinBox([0, 0, 0], 0, reflect, box),
      [0, 0, 0]
    );
    assert.deepEqual(
      rotatePositionWithinBox([0, 0, 0], 1, reflect, box),
      [0, 0, 2]
    );
    assert.deepEqual(
      rotatePositionWithinBox([0, 0, 0], 2, reflect, box),
      [2, 0, 3]
    );
    assert.deepEqual(
      rotatePositionWithinBox([0, 0, 0], 3, reflect, box),
      [3, 0, 0]
    );
  });
});
