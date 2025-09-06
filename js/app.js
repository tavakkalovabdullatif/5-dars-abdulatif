import { aiChoice } from "./ai-choice.js";
import { checkWinner } from "./check-winner.js";
import {
  elAi,
  elHands,
  elPlayer,
  elRefreshGame,
  elStatus,
} from "./html-elements.js";
import { switchZone } from "./switch-zone.js";

elHands.forEach((hand) => {
  hand.addEventListener("click", (evt) => {
    const player = evt.target.alt;
    const playerScr = evt.target;
    switchZone(true);
    elPlayer.scr = playerScr;
  });

  setTimeout(() => {
    const ai = aiChoice(mode);
    elAi.scr = `/images/${ai}.svg`;
    const winner = checkWinner(ai, player);
    elStatus.innerText = winner;
  }, 1500);
});

elRefreshGame.addEventListener("click", refreshGame());
