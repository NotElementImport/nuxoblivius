import { suite, test as $test } from "node:test";
import * as assert from "node:assert";
import * as fs from "fs"
import * as path from "path"

var packageName = "";

export const createTestPackage = (name) => {
  const $package = `@nuxoblivius/${name}`;

  suite($package, async () => {
    packageName = $package;
    for (const childName of fs.readdirSync(path.join(import.meta.dirname, `${name}/dist/test`))) {
      console.log(childName);

      if (childName.startsWith("test.") && childName.endsWith(".js")) {
        await import(
          path.join(import.meta.dirname, `${name}/dist/test`, childName)
        );
      }
    }
    packageName = "";
  });
};

export const test = (description, handle) => {
  $test(`${packageName}: ${description}`, async () => {
    await handle(assert);
  });
};
