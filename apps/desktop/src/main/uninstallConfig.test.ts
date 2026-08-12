import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("Windows uninstall removes only marker-owned CLI shims and preserves user state", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("../../package.json", import.meta.url), "utf8"),
  ) as {
    build?: { nsis?: { include?: string; deleteAppDataOnUninstall?: boolean } };
  };
  assert.equal(packageJson.build?.nsis?.include, "build/installer.nsh");
  assert.equal(packageJson.build?.nsis?.deleteAppDataOnUninstall, false);

  const include = await readFile(
    new URL("../../build/installer.nsh", import.meta.url),
    "utf8",
  );
  assert.match(include, /rem Tutti CLI shim/);
  assert.match(
    include,
    /!ifdef BUILD_UNINSTALLER[\s\S]*Function un\.RemoveOwnedTuttiShim[\s\S]*FunctionEnd[\s\S]*!endif/,
  );
  assert.match(include, /\$PROFILE\\\.tutti\\bin\\tutti\.cmd/);
  assert.match(include, /\$PROFILE\\\.local\\bin\\tutti\.cmd/);
  assert.match(include, /\$PROFILE\\bin\\tutti\.cmd/);
  assert.doesNotMatch(include, /RMDir\s+\/r/i);
  assert.doesNotMatch(
    include,
    /Delete\s+"\$PROFILE\\\.tutti(?!\\bin\\tutti\.cmd)/i,
  );
});
