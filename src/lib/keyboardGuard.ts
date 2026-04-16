import type React from "react";

type GuardConfig = {
  allowedKeys: ReadonlySet<string>;
  allowCtrlKeys: readonly string[];
  allowPattern: RegExp;
};

type KeyboardGuard = (e: React.KeyboardEvent) => void;

function createKeyboardGuard({
  allowedKeys,
  allowCtrlKeys,
  allowPattern,
}: GuardConfig): KeyboardGuard {
  return (e: React.KeyboardEvent): void => {
    if (allowedKeys.has(e.key)) return;
    if ((e.ctrlKey || e.metaKey) && allowCtrlKeys.includes(e.key.toLowerCase()))
      return;
    if (!allowPattern.test(e.key)) e.preventDefault();
  };
}

export const phoneKeyboardGuard = createKeyboardGuard({
  allowedKeys: new Set([
    "Backspace",
    "Delete",
    "Tab",
    "Escape",
    "Enter",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
    "Home",
    "End",
  ]),
  allowCtrlKeys: ["a", "c", "v", "x"],
  allowPattern: /^\d$/,
});
