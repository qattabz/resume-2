const returnToTop = document.querySelector("[data-return-to-top]");
if (returnToTop) {
  const showAfter = Number(returnToTop.dataset.showAfter);
  const updateVisibility = () => {
    returnToTop.hidden = window.scrollY <= showAfter;
  };

  window.addEventListener("scroll", updateVisibility, { passive: true });
  updateVisibility();

  returnToTop.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  });
}

const menu = document.querySelector("[data-site-menu]");
if (menu) {
  const panel = menu.querySelector(".site-menu-panel");
  const backButton = menu.querySelector("[data-menu-back]");
  const lists = [...panel.querySelectorAll(".site-menu-list")];
  const rootList = lists[0];
  const openOnHover = menu.dataset.openOnHover === "true";
  const mobileNavigation = menu.dataset.mobileNavigation === "true";
  const hoverDelay = Number(menu.dataset.hoverDelay) || 0;
  const closeDelay = Number(menu.dataset.closeDelay) || 0;
  const expandedItems = new Set();
  const timers = new Map();
  const mobileStack = [];
  let mobileQuery = window.matchMedia("(max-width: 700px)");
  const viewportWidth = () => document.documentElement.clientWidth || window.innerWidth;

  const chooseSide = (leftSpace, rightSpace, width) => {
    if (rightSpace >= width && leftSpace < width) return "right";
    if (leftSpace >= width && rightSpace < width) return "left";
    if (leftSpace >= width && rightSpace >= width) {
      return rightSpace >= leftSpace ? "right" : "left";
    }
    return rightSpace >= leftSpace ? "right" : "left";
  };

  const positionMenuPanel = () => {
    if (!menu.open || isMobileMenu()) return;
    const trigger = menu.querySelector("summary");
    const triggerRect = trigger?.getBoundingClientRect();
    if (!triggerRect) return;
    const leftSpace = triggerRect.right;
    const rightSpace = viewportWidth() - triggerRect.left;
    const maxSpace = Math.max(leftSpace, rightSpace);
    menu.style.setProperty("--menu-panel-max-width", `${Math.max(0, Math.min(440, maxSpace - 16))}px`);
    const panelWidth = panel.getBoundingClientRect().width;
    menu.dataset.panelSide = chooseSide(leftSpace, rightSpace, panelWidth);
  };

  const positionSubmenu = (item) => {
    if (isMobileMenu()) return;
    const submenu = item.querySelector(":scope > .site-submenu");
    const itemRect = item.getBoundingClientRect();
    if (!submenu || !itemRect) return;
    const leftSpace = itemRect.left;
    const rightSpace = viewportWidth() - itemRect.right;
    const maxSpace = Math.max(leftSpace, rightSpace);
    item.style.setProperty("--submenu-max-width", `${Math.max(0, Math.min(440, maxSpace - 16))}px`);
    const submenuWidth = submenu.getBoundingClientRect().width;
    const side = chooseSide(leftSpace, rightSpace, submenuWidth);
    item.dataset.submenuSide = side;
    const toggle = item.querySelector(":scope > .site-menu-row [data-submenu-toggle]");
    if (toggle) toggle.textContent = side === "right" ? ">" : "<";
  };

  const repositionOpenMenus = () => {
    positionMenuPanel();
    expandedItems.forEach(positionSubmenu);
  };

  const isMobileMenu = () => mobileNavigation && mobileQuery.matches;

  const clearTimer = (item) => {
    const timer = timers.get(item);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.delete(item);
    }
  };

  const collapseItem = (item) => {
    clearTimer(item);
    item.classList.remove("is-expanded");
    delete item.dataset.submenuSide;
    item.style.removeProperty("--submenu-max-width");
    const toggle = item.querySelector(":scope > .site-menu-row [data-submenu-toggle]");
    toggle?.setAttribute("aria-expanded", "false");
    if (toggle) toggle.textContent = ">";
    expandedItems.delete(item);
    item.querySelectorAll(".site-menu-item.is-expanded").forEach((child) => {
      child.classList.remove("is-expanded");
      delete child.dataset.submenuSide;
      child.style.removeProperty("--submenu-max-width");
      child.querySelector(":scope > .site-menu-row [data-submenu-toggle]")?.setAttribute("aria-expanded", "false");
      expandedItems.delete(child);
      clearTimer(child);
    });
  };

  const expandItem = (item) => {
    const siblings = [...item.parentElement.children].filter(
      (sibling) => sibling !== item && sibling.classList.contains("site-menu-item")
    );
    siblings.forEach(collapseItem);
    item.classList.add("is-expanded");
    item.querySelector(":scope > .site-menu-row [data-submenu-toggle]")?.setAttribute("aria-expanded", "true");
    expandedItems.add(item);
    positionSubmenu(item);
  };

  const resetMobileNavigation = () => {
    mobileStack.splice(0, mobileStack.length);
    expandedItems.forEach(collapseItem);
    if (!isMobileMenu()) {
      panel.removeAttribute("data-mobile-level");
      backButton.hidden = true;
      lists.forEach((list) => { list.hidden = false; });
      return;
    }
    if (rootList) {
      mobileStack.push({ list: rootList, button: null });
      lists.forEach((list) => { list.hidden = list !== rootList; });
    }
    panel.removeAttribute("data-mobile-level");
    backButton.hidden = true;
  };

  const drillInto = (button) => {
    const item = button.closest(".site-menu-item");
    const childList = item?.querySelector(":scope > .site-submenu > .site-menu-list");
    if (!childList) return;
    menu.open = true;
    button.setAttribute("aria-expanded", "true");
    mobileStack.push({ list: childList, button });
    lists.forEach((list) => { list.hidden = list !== childList; });
    panel.dataset.mobileLevel = childList.dataset.menuLevel;
    backButton.hidden = false;
  };

  panel.querySelectorAll("[data-submenu-toggle]").forEach((button) => {
    const item = button.closest(".site-menu-item");
    button.addEventListener("click", () => {
      if (isMobileMenu()) {
        drillInto(button);
      } else if (item.classList.contains("is-expanded")) {
        collapseItem(item);
      } else {
        expandItem(item);
      }
    });

    item.addEventListener("pointerenter", (event) => {
      if (openOnHover && !isMobileMenu() && event.pointerType !== "touch") {
        clearTimer(item);
        timers.set(item, window.setTimeout(() => expandItem(item), hoverDelay));
      }
    });
    item.addEventListener("pointerleave", () => {
      if (openOnHover && !isMobileMenu()) {
        clearTimer(item);
        timers.set(item, window.setTimeout(() => collapseItem(item), closeDelay));
      }
    });
    item.addEventListener("focusin", () => {
      if (openOnHover && !isMobileMenu()) {
        clearTimer(item);
        expandItem(item);
      }
    });
  });

  backButton.addEventListener("click", () => {
    if (mobileStack.length <= 1) return;
    const current = mobileStack.pop();
    current.button?.setAttribute("aria-expanded", "false");
    const parent = mobileStack[mobileStack.length - 1];
    lists.forEach((list) => { list.hidden = list !== parent.list; });
    panel.dataset.mobileLevel = parent.list.dataset.menuLevel;
    backButton.hidden = mobileStack.length <= 1;
  });

  menu.addEventListener("toggle", () => {
    if (!menu.open) {
      resetMobileNavigation();
      delete menu.dataset.panelSide;
      menu.style.removeProperty("--menu-panel-max-width");
    } else if (isMobileMenu()) {
      resetMobileNavigation();
    } else {
      positionMenuPanel();
    }
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest(".site-page-link")) {
      menu.open = false;
      resetMobileNavigation();
    }
  });

  menu.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!menu.contains(document.activeElement)) expandedItems.forEach(collapseItem);
    }, 0);
  });

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && menu.open) {
      menu.open = false;
      resetMobileNavigation();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) {
      if (isMobileMenu() && mobileStack.length > 1) {
        event.preventDefault();
        backButton.click();
        return;
      }
      menu.open = false;
      resetMobileNavigation();
      menu.querySelector("summary").focus();
    }
  });

  mobileQuery.addEventListener?.("change", () => {
    resetMobileNavigation();
    repositionOpenMenus();
  });
  window.addEventListener("resize", repositionOpenMenus);
  window.addEventListener("scroll", repositionOpenMenus, { capture: true, passive: true });
  resetMobileNavigation();
}
