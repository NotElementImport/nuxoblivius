import { test } from "../../../unit.module.js";
import { ObservableRef } from "../interface/ObservableRef.js";

test("ObservableRef: Shallow", (assert) => {
  const primitive = new ObservableRef(0, { shallow: true });
  const object = new ObservableRef({ counter: 0 }, { shallow: true });

  var primitiveIsTrack = false;
  var objectIsTrack = false;

  primitive.getObservable().addObserver(() => {
    primitiveIsTrack = true;
  });
  object.getObservable().addObserver(() => {
    objectIsTrack = true;
  });

  primitive.setValue(10);
  object.getValue().counter = 10;

  assert.equal(primitiveIsTrack, true);
  assert.equal(objectIsTrack, false);
});

test("ObservableRef: Deep", (assert) => {
  const object = new ObservableRef({ counter: 0 }, {});

  var objectIsTrack = false;

  object.getObservable().addObserver(() => {
    objectIsTrack = true;
  });

  object.getValue().counter = 10;

  assert.equal(objectIsTrack, true);
});
