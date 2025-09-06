import { elPlayer } from "./html-elements.js";
import { switchZone } from "./switch-zone.js";

export function refreshGame() {
  switchZone(false);
  elPlayer.scr = `/images/oval.svg`;
}
