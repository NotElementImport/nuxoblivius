import { test } from "../../../unit.module.js";
import { Reactive } from "../interface/Reactive.js";

test("Reactive: Watching", (assert) => {
  var watchCounter = 0;
  const counter = Reactive.shallowValue(0);

  Reactive.watch(counter, () => {
    watchCounter += 1;
  });

  counter.set(v => v + 1);
  counter.set(v => v + 1);

  assert.equal(watchCounter, 2);

  // Complex:

  watchCounter = 0;
  const complex = Reactive.value({
    counter: 0
  });

  Reactive.watch(complex, () => {
    watchCounter += 1;
  });

  complex.get().counter += 1;
  complex.get().counter += 1;

  assert.equal(watchCounter, 2);

  // Bypass by anon func

  watchCounter = 0;
  const test = Reactive.shallowValue(0);

  Reactive.watch(() => test.get(), () => {
    watchCounter += 1;
  });

  test.set(v => v + 1);
  test.set(v => v + 1);

  assert.equal(watchCounter, 2);
});
