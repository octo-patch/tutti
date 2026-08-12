import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("provider login keeps the dialog visible while the async action settles", async () => {
  const source = await readFile(
    new URL(
      "../renderer/src/features/workspace-agent/ui/DesktopAgentProviderManageDialog.tsx",
      import.meta.url
    ),
    "utf8"
  );
  const runActionStart = source.indexOf("const runAction = useCallback");
  const dialogStart = source.indexOf("return (", runActionStart);
  assert.notEqual(runActionStart, -1);
  assert.notEqual(dialogStart, -1);
  const runActionSource = source.slice(runActionStart, dialogStart);
  assert.match(runActionSource, /setLocalPendingActions/);
  assert.match(runActionSource, /agentProviderStatusService\.runAction/);
  assert.doesNotMatch(runActionSource, /onOpenChange\(false\)/);
});
