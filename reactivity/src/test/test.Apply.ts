import { test } from "../../../unit.module.js";
import { Reactive } from "../interface/Reactive.js";

test("Reactive: Apply", (assert) => {
  const a = Reactive.value(5);

  // Direct

  assert.equal(
    Reactive.apply(a, () => 10),
    10
  );

  // From method

  a.set(5);

  assert.equal(
    Reactive.apply(() => a, () => 10), 10
  );

  // None reactive

  assert.equal(
    // @ts-ignore
    Reactive.apply(20, () => 10), 10
  );
});
