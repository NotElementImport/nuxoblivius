import { test } from "../../../unit.module.js";
import { Reactive } from "../interface/Reactive.js";

test("Reactive: Computed", (assert) => {
  // Basic:

  const a = Reactive.value(5);
  const b = Reactive.value(5);
  // @ts-ignore
  const c = Reactive.computed(() => a + b);

  assert.equal(c, 10);

  a.set(10);
  b.set(10);

  assert.equal(c, 20);
});
