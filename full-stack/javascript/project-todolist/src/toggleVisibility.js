// import hiddenImg from "./images/visibility/hidden grey200.png";
// import visibleImg from "./images/visibility/visible grey70.png";

import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { updateDisplay } from "./updateDisplay.js";


export function toggleVisibility() {
    const globalState = readGlobalState();

    const hiddenImg = "./images/visibility/hidden grey200.png";
    const visibleImg = "./images/visibility/visible grey70.png";
    const visibilityIcons = [hiddenImg, visibleImg];

    const visibilityButton = document.querySelector(".visibility");

    if (globalState.visible === true) {
        visibilityButton.setAttribute("src", visibilityIcons[0]);
        visibilityButton.setAttribute("title", "Show completed tasks"); 
        globalState.visible = false; 
        saveGlobalState(globalState);
    }

    else {
        visibilityButton.setAttribute("src", visibilityIcons[1]);
        visibilityButton.setAttribute("title", "Hide completed tasks"); 
        globalState.visible = true; 
        saveGlobalState(globalState);
    }

    updateDisplay();
}