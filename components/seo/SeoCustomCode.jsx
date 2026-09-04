"use client";

import { useEffect } from "react";

const appendMarkup = (target, markup, placement) => {
  if (!markup?.trim() || !target) return () => {};

  const template = document.createElement("template");
  template.innerHTML = markup.trim();
  const appendedNodes = [];

  template.content.childNodes.forEach((node) => {
    let nextNode = node.cloneNode(true);

    if (nextNode.nodeType === Node.ELEMENT_NODE) {
      if (nextNode.tagName === "SCRIPT") {
        const script = document.createElement("script");
        Array.from(nextNode.attributes).forEach((attr) => {
          script.setAttribute(attr.name, attr.value);
        });
        script.text = nextNode.textContent || "";
        nextNode = script;
      }

      nextNode.setAttribute("data-etmam-seo-code", placement);
    }

    target.appendChild(nextNode);
    appendedNodes.push(nextNode);
  });

  return () => {
    appendedNodes.forEach((node) => node.parentNode?.removeChild(node));
  };
};

export const SeoCustomCode = ({ headCode, bodyCode }) => {
  useEffect(() => {
    const cleanups = [
      appendMarkup(document.head, headCode, "head"),
      appendMarkup(document.body, bodyCode, "body"),
    ];

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [headCode, bodyCode]);

  return null;
};
