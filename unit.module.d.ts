import * as $assert from "node:assert";

export declare function createTestPackage(name: string): void;

export declare function test(description: string, handle: (assert: typeof $assert) => void | Promise<void>): void;
