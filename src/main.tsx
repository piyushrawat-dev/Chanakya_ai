import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Post-render: ensure any bare asterisk used as required-field marker is wrapped
// with a styled span so it consistently appears red across the app.
// This runs once after the initial render.
function wrapAsterisks() {
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    null,
  );
  const nodesToReplace: Text[] = [];
  let node: Text | null = walker.nextNode() as Text | null;
  while (node) {
    if (node.nodeValue && node.nodeValue.includes("*")) {
      // Only consider simple single-character asterisks or those surrounded by whitespace/punctuation
      const trimmed = node.nodeValue.trim();
      if (trimmed === "*" || /(^|\s)\*(\s|$)/.test(node.nodeValue)) {
        nodesToReplace.push(node);
      }
    }
    node = walker.nextNode() as Text | null;
  }

  nodesToReplace.forEach((textNode) => {
    const parent = textNode.parentNode;
    if (!parent) return;
    const parts = textNode.nodeValue!.split(/(\*)/g);
    const frag = document.createDocumentFragment();
    parts.forEach((part) => {
      if (part === "*") {
        const span = document.createElement("span");
        span.className = "required-asterisk text-red-400";
        span.textContent = "*";
        frag.appendChild(span);
      } else if (part.length > 0) {
        frag.appendChild(document.createTextNode(part));
      }
    });
    parent.replaceChild(frag, textNode);
  });
}

if (typeof window !== "undefined") {
  // Delay to ensure React hydration completed
  requestAnimationFrame(() => {
    try {
      wrapAsterisks();
    } catch (e) {
      // fail silently
      // console.warn('wrapAsterisks failed', e);
    }
    try {
      attachDanteCloseFix();
    } catch (e) {
      // ignore
    }
  });
}

function attachDanteCloseFix() {
  const containerSelectors = [
    '[id*="dante"]',
    '[class*="dante"]',
    ".bubble-embed",
    ".bubble-panel",
    ".dante-panel",
  ];

  function hideAncestor(el: Element) {
    for (const sel of containerSelectors) {
      const ancestor = el.closest(sel);
      if (ancestor && ancestor instanceof HTMLElement) {
        if (ancestor.id === "mobile-menu" || ancestor.id === "chanakya-mobile-menu") {
          continue;
        }
        ancestor.style.display = "none";
        ancestor.setAttribute("data-dante-closed", "1");
        return true;
      }
    }
    const dialog = el.closest('[role="dialog"]');
    if (dialog && dialog instanceof HTMLElement) {
      if (dialog.id === "mobile-menu" || dialog.id === "chanakya-mobile-menu") {
        return false;
      }
      dialog.style.display = "none";
      dialog.setAttribute("data-dante-closed", "1");
      return true;
    }
    return false;
  }

  function isCloseElement(el: Element) {
    try {
      const aria =
        (el as HTMLElement).getAttribute("aria-label") ||
        (el as HTMLElement).getAttribute("title") ||
        (el as HTMLElement).textContent ||
        "";
      const text = aria.toLowerCase();
      if (text.includes("close") || text.trim() === "×" || text.trim() === "x")
        return true;
      // check for svg cross icon pattern inside
      const svg = el.querySelector && el.querySelector("svg");
      if (svg && svg.innerHTML && svg.innerHTML.indexOf("M6 18L18 6") !== -1)
        return true;
    } catch (e) {}
    return false;
  }

  function scanAndAttach(root: ParentNode | Document = document) {
    const candidates = Array.from(
      (root as Document).querySelectorAll
        ? (root as Document).querySelectorAll('button, [role="button"], a')
        : ([] as any),
    ) as Element[];
    candidates.forEach((el: Element) => {
      const htmlEl = el as HTMLElement;
      if ((htmlEl.dataset as any).danteAttached) return;
      // Skip attaching listeners to close buttons within our own mobile navigation menu
      if (el.closest('#mobile-menu') || el.closest('#chanakya-mobile-menu')) return;

      if (isCloseElement(el)) {
        htmlEl.addEventListener(
          "click",
          (e) => {
            const handled = hideAncestor(el);
            if (handled) {
              e.stopPropagation();
              e.preventDefault();
            }
          },
          { passive: false },
        );
        (htmlEl.dataset as any).danteAttached = "1";
      }
    });
  }

  // initial scan
  scanAndAttach(document);

  // observe mutations to attach to dynamically injected elements
  const mo = new MutationObserver((mutations) => {
    mutations.forEach((m) => {
      if (m.addedNodes && m.addedNodes.length) {
        m.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            scanAndAttach(node);
          }
        });
      }
    });
  });
  mo.observe(document.body, { childList: true, subtree: true });
}
