import { cloneTemplate } from "../dom.js";

export function renderAbout(root) {
  const view = cloneTemplate("about-template");
  root.replaceChildren(view);
}
