import { elGameZone, elProgressZone } from "./html-elements.js";

export function switchZone(boolean) {
  if (boolean) {
    elGameZone.classList.add("hidden");
    elProgressZone.classList.remove("hidden");
  } else {
    elGameZone.classList.remove("hidden");
    elProgressZone.classList.add("hidden");
  }
}
