import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const script = await readFile(new URL("../static/page-navigation.js", import.meta.url), "utf8");

function createMenuFixture({
  mobile = false,
  viewportWidth = 1000,
  panelWidth = 280,
  triggerRect = { left: 750, right: 830 },
  itemRect = { left: 720, right: 760 },
  submenuWidth = 300
} = {}) {
  const createStyle = () => ({
    values: new Map(),
    setProperty(name, value) { this.values.set(name, value); },
    removeProperty(name) { this.values.delete(name); }
  });
  const menuHandlers = {};
  const panelHandlers = {};
  const backHandlers = {};
  const itemHandlers = {};
  const toggleHandlers = {};
  const toggleAttrs = {};
  const rootList = { dataset: { menuLevel: "2" }, hidden: false, children: [] };
  const childList = {
    dataset: { menuLevel: "3" },
    hidden: false,
    children: [],
    getBoundingClientRect: () => ({ width: submenuWidth })
  };
  const itemClasses = new Set(["site-menu-item", "has-children"]);
  const item = {
    parentElement: rootList,
    dataset: {},
    style: createStyle(),
    getBoundingClientRect: () => itemRect,
    classList: {
      add: (value) => itemClasses.add(value),
      remove: (value) => itemClasses.delete(value),
      contains: (value) => itemClasses.has(value)
    },
    addEventListener: (type, callback) => { itemHandlers[type] = callback; },
    querySelector: (selector) => selector.includes("[data-submenu-toggle]") ? toggle : childList,
    querySelectorAll: () => []
  };
  const toggle = {
    textContent: ">",
    addEventListener: (type, callback) => { toggleHandlers[type] = callback; },
    setAttribute: (name, value) => { toggleAttrs[name] = value; },
    closest: (selector) => selector === ".site-menu-item" ? item : null
  };
  rootList.children.push(item);

  const backButton = {
    hidden: true,
    addEventListener: (type, callback) => { backHandlers[type] = callback; },
    click: () => backHandlers.click()
  };
  const panel = {
    dataset: {},
    getBoundingClientRect: () => ({ width: panelWidth }),
    removeAttribute: (name) => {
      if (name === "data-mobile-level") delete panel.dataset.mobileLevel;
    },
    addEventListener: (type, callback) => { panelHandlers[type] = callback; },
    querySelectorAll: (selector) => selector === "[data-submenu-toggle]" ? [toggle] : [rootList, childList]
  };
  const summary = {
    focusCalled: false,
    focus() { this.focusCalled = true; },
    getBoundingClientRect: () => triggerRect
  };
  const menu = {
    dataset: {
      openOnHover: "true",
      hoverDelay: "150",
      closeDelay: "200",
      mobileNavigation: "true",
      highlightActive: "true",
      maxLevels: "4"
    },
    open: false,
    style: createStyle(),
    handlers: menuHandlers,
    addEventListener: (type, callback) => { menuHandlers[type] = callback; },
    querySelector: (selector) => {
      if (selector === ".site-menu-panel") return panel;
      if (selector === "[data-menu-back]") return backButton;
      if (selector === "summary") return summary;
      return null;
    },
    contains: () => true
  };
  return {
    menu, panel, backButton, rootList, childList, item, toggle,
    itemClasses, toggleAttrs, toggleHandlers, itemHandlers, backHandlers, panelHandlers,
    summary,     mobile,
    viewportWidth
  };
}

function initializePage({ scrollY = 0, reducedMotion = false, menuFixture = null } = {}) {
  const handlers = {};
  const button = {
    dataset: { showAfter: "400" },
    hidden: false,
    addEventListener: (type, callback) => { handlers[`button:${type}`] = callback; }
  };
  const windowHandlers = {};
  const scrollCalls = [];
  const documentHandlers = {};
  const document = {
    activeElement: null,
    documentElement: { clientWidth: menuFixture?.viewportWidth ?? 1000 },
    querySelector: (selector) => {
      if (selector === "[data-return-to-top]") return button;
      if (selector === "[data-site-menu]") return menuFixture?.menu ?? null;
      return null;
    },
    addEventListener: (type, callback) => { documentHandlers[type] = callback; }
  };
  let nextTimer = 0;
  const timers = new Map();
  const window = {
    scrollY,
    innerWidth: menuFixture?.viewportWidth ?? 1000,
    addEventListener: (type, callback, options) => { windowHandlers[type] = { callback, options }; },
    matchMedia: (query) => ({
      matches: query.includes("max-width") ? Boolean(menuFixture?.mobile) : reducedMotion,
      addEventListener: () => {}
    }),
    setTimeout: (callback) => {
      const id = ++nextTimer;
      timers.set(id, callback);
      return id;
    },
    clearTimeout: (id) => timers.delete(id),
    scrollTo: (options) => { scrollCalls.push(options); }
  };

  vm.runInNewContext(script, { document, window });
  return { button, handlers, window, windowHandlers, scrollCalls, documentHandlers, timers, menuFixture };
}

test("return-to-top control follows configured threshold and scrolls smoothly", () => {
  const page = initializePage();
  assert.equal(page.button.hidden, true);
  page.window.scrollY = 400;
  page.windowHandlers.scroll.callback();
  assert.equal(page.button.hidden, true);
  page.window.scrollY = 401;
  page.windowHandlers.scroll.callback();
  assert.equal(page.button.hidden, false);
  assert.equal(page.windowHandlers.scroll.options.passive, true);
  page.handlers["button:click"]();
  assert.equal(page.scrollCalls[0].top, 0);
  assert.equal(page.scrollCalls[0].behavior, "smooth");
});

test("return-to-top control avoids animation for reduced-motion users", () => {
  const page = initializePage({ reducedMotion: true });
  page.handlers["button:click"]();
  assert.equal(page.scrollCalls[0].behavior, "auto");
});

test("mobile Resume menu drills into one child level and backs out", () => {
  const fixture = createMenuFixture({ mobile: true });
  const page = initializePage({ menuFixture: fixture });
  fixture.toggleHandlers.click();
  assert.equal(fixture.menu.open, true);
  assert.equal(fixture.rootList.hidden, true);
  assert.equal(fixture.childList.hidden, false);
  assert.equal(fixture.backButton.hidden, false);
  assert.equal(fixture.toggleAttrs["aria-expanded"], "true");

  fixture.backHandlers.click();
  assert.equal(fixture.rootList.hidden, false);
  assert.equal(fixture.childList.hidden, true);
  assert.equal(fixture.backButton.hidden, true);
  assert.equal(fixture.toggleAttrs["aria-expanded"], "false");
});

test("Escape backs up one mobile level before closing the menu", () => {
  const fixture = createMenuFixture({ mobile: true });
  const page = initializePage({ menuFixture: fixture });
  fixture.toggleHandlers.click();
  page.documentHandlers.keydown({ key: "Escape", preventDefault() {} });
  assert.equal(fixture.menu.open, true);
  assert.equal(fixture.rootList.hidden, false);
  assert.equal(fixture.childList.hidden, true);
});

test("desktop hover opens and closes the submenu using configured delays", () => {
  const fixture = createMenuFixture();
  const page = initializePage({ menuFixture: fixture });
  fixture.itemHandlers.pointerenter({ pointerType: "mouse" });
  const openTimer = [...page.timers.values()][0];
  openTimer();
  assert.equal(fixture.itemClasses.has("is-expanded"), true);
  assert.equal(fixture.toggleAttrs["aria-expanded"], "true");

  fixture.itemHandlers.pointerleave();
  const closeTimer = [...page.timers.values()][0];
  closeTimer();
  assert.equal(fixture.itemClasses.has("is-expanded"), false);
  assert.equal(fixture.toggleAttrs["aria-expanded"], "false");
});

test("desktop submenu opens toward the side with enough available space", () => {
  const rightFixture = createMenuFixture({
    itemRect: { left: 100, right: 140 },
    submenuWidth: 300
  });
  const rightPage = initializePage({ menuFixture: rightFixture });
  rightFixture.itemHandlers.pointerenter({ pointerType: "mouse" });
  [...rightPage.timers.values()][0]();
  assert.equal(rightFixture.item.dataset.submenuSide, "right");
  assert.equal(rightFixture.toggle.textContent, ">");

  const leftFixture = createMenuFixture({
    itemRect: { left: 720, right: 760 },
    submenuWidth: 300
  });
  const leftPage = initializePage({ menuFixture: leftFixture });
  leftFixture.itemHandlers.pointerenter({ pointerType: "mouse" });
  [...leftPage.timers.values()][0]();
  assert.equal(leftFixture.item.dataset.submenuSide, "left");
  assert.equal(leftFixture.toggle.textContent, "<");
});

test("Resume dropdown aligns to the side with enough available space", () => {
  const fixture = createMenuFixture({
    triggerRect: { left: 750, right: 830 },
    panelWidth: 280
  });
  const page = initializePage({ menuFixture: fixture });
  fixture.menu.open = true;
  fixture.menu.handlers.toggle();
  assert.equal(fixture.menu.dataset.panelSide, "left");

  fixture.menu.querySelector("summary").getBoundingClientRect = () => ({ left: 100, right: 180 });
  page.windowHandlers.resize.callback();
  assert.equal(fixture.menu.dataset.panelSide, "right");
});

test("Escape closes the Resume menu and returns focus to its trigger", () => {
  const fixture = createMenuFixture();
  fixture.menu.open = true;
  const page = initializePage({ menuFixture: fixture });
  page.documentHandlers.keydown({ key: "Escape" });
  assert.equal(fixture.menu.open, false);
  assert.equal(fixture.summary.focusCalled, true);
});
