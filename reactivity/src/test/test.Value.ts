import { test } from "../../../unit.module.js";
import { Reactive } from "../interface/Reactive.js";

test("Reactive: Value", (assert) => {
  // Basic:

  const counter = Reactive.value(0);

  assert.equal(counter, 0);

  counter.set(v => v + 1);

  assert.equal(counter, 1);

  // Complex:

  const complex = Reactive.value({
    counter: 0
  });

  assert.equal(complex.get().counter, 0);

  complex.get().counter += 1;

  assert.equal(complex.get().counter, 1);
});
