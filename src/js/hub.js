import { CONFIG } from "../config.js";
document.getElementById("c-ai").href = CONFIG.AI_CALLING_LINK;
document.getElementById("c-app").href = CONFIG.CAMPAIGN_APP_PDF;

// Open the campaign app PDF in a popup on this page instead of a new tab.
const pop = document.createElement("div");
pop.id = "pdf-pop";
pop.hidden = true;
pop.innerHTML = '<div class="pdf-sheet"><button type="button" id="pdf-close" aria-label="Close">✕</button><iframe id="pdf-frame" title="Campaign App proposal"></iframe></div>';
document.body.appendChild(pop);
const frame = pop.querySelector("#pdf-frame");
const closePop = () => { pop.hidden = true; frame.removeAttribute("src"); };
document.getElementById("c-app").addEventListener("click", (e) => {
  e.preventDefault();
  frame.src = CONFIG.CAMPAIGN_APP_PDF + "#toolbar=0&navpanes=0&scrollbar=0&view=FitH";
  pop.hidden = false;
});
pop.querySelector("#pdf-close").addEventListener("click", closePop);
pop.addEventListener("click", (e) => { if (e.target === pop) closePop(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !pop.hidden) closePop(); });
