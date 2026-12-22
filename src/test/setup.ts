import { cleanup, configure } from "@testing-library/react";
import { afterEach } from "vitest";

/** Vitest sets process in every environment, but tsconfig.app.json has no node types. */
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

configure({
  // getByRole's hidden-element check calls getComputedStyle on every element, which is slow in jsdom.
  // Skip it locally and run it in CI (testing-strategy.md section 4, dom-testing-library issue 820).
  // A query whose result depends on hidden elements passes { hidden: false } itself.
  defaultHidden: !env.CI,
  // A full parallel run makes renders slow enough that the default 1 second waitFor and findBy limit
  // times out on conditions that do become true. A passing wait still returns as soon as it holds.
  asyncUtilTimeout: 3000,
});

// Testing Library unmounts after each test on its own only when afterEach is a global,
// and vitest.config.ts doesn't turn on Vitest globals.
afterEach(cleanup);

// Testing Library sets this flag for the whole file only when beforeAll and afterAll are globals.
// React logs its "not wrapped in act(...)" warning only while the flag is true.
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// jsdom has no showModal or close on HTMLDialogElement, so a native dialog throws on showModal().
// Each stand-in is defined only when jsdom lacks it, so a later jsdom keeps its own.
if (typeof HTMLDialogElement !== "undefined") {
  if (typeof HTMLDialogElement.prototype.showModal !== "function") {
    HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
      this.setAttribute("open", "");
    };
  }
  if (typeof HTMLDialogElement.prototype.close !== "function") {
    HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
      this.removeAttribute("open");
    };
  }
}

// jsdom has no ResizeObserver. Fluent's MessageBar and AG Grid construct one on mount.
if (typeof globalThis.ResizeObserver === "undefined") {
  globalThis.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
