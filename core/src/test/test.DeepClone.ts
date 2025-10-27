import { test } from "../../../unit.module.js";
import { DeepClone } from "../infrastructure/Utils/DeepCloneUtils.js";

test("DeepCloneUtils: ", (assert) => {
  const deepClone = new DeepClone();

  const original = { message: "Hello", meta: { version: "1" } };
  const cloned = deepClone.clone(original);

  assert.deepEqual(original, cloned);

  original.message = "New message";

  assert.notEqual(original.message, cloned.message);

  original.meta.version = "2";

  assert.notEqual(original.meta.version, cloned.meta.version);

});
