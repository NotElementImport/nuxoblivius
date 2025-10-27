import { test } from "../../../unit.module.js";
import { Observable } from "../infrastructure/Utils/Observable.js";

test("Observable: Functional", (assert) => {
  const instance = new Observable();

  var counter = 0;

  const unWatch = instance.addObserver(() => {
    counter += 1;
  });

  instance.notifyObservers();
  instance.notifyObservers();

  assert.equal(counter, 2);

  unWatch();

  instance.notifyObservers();
  instance.notifyObservers();

  assert.equal(counter, 2);
});
