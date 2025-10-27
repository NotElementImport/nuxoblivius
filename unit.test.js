import * as fs from "fs"
import { createTestPackage } from "./unit.module.js";

const packages = [
  "core",
  "reactivity"
];

(async () => {
  for (const packageName of packages) {
    if (fs.existsSync(`./${packageName}/dist/test`)) {
      createTestPackage(packageName);
    }
    else {
      throw new Error(`Package ${packageName} not found`);
    }
  }
})();
