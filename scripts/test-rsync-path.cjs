"use strict";

const test = require("node:test");
const assert = require("node:assert");
const { windowsPathForRsync } = require("../src/utils/rsync-path.ts");

test("cwRsync gets a cygdrive path", () => {
  assert.equal(
    windowsPathForRsync("C:\\Check\\work\\rsync-src", "cygdrive"),
    "/cygdrive/c/Check/work/rsync-src",
  );
});

test("Git for Windows rsync gets an msys path", () => {
  assert.equal(
    windowsPathForRsync("D:/Backup/vault", "msys"),
    "/d/Backup/vault",
  );
});

test("a path without a drive letter is only given forward slashes", () => {
  assert.equal(windowsPathForRsync("relative\\dir", "cygdrive"), "relative/dir");
});
