import expandImg from "./images/expanded.png";
import collapseImg from "./images/collapsed.png"; 

import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { updateDisplay } from "./updateDisplay.js";



export function toggleExpand() {
    const globalState = readGlobalState();

    // const expandImg = "images/expanded.png";
    // const collapseImg = "images/collapsed.png"; 
    const expandIcons = [expandImg, collapseImg]; 

    const expandButton = document.querySelector(".expand");
    const mainParent = document.querySelector(".main"); 

    if (globalState.expanded === true) {
        expandButton.setAttribute("src", expandIcons[0]);
        expandButton.setAttribute("title", "Collapse tasks");
        globalState.expanded = false; 
        saveGlobalState(globalState);
        // mainParent.style.width = "735px";
    }

    else {
        expandButton.setAttribute("src", expandIcons[1]);
        globalState.expanded = true; 
        expandButton.setAttribute("title", "Expand tasks");
        saveGlobalState(globalState);
        // mainParent.style.width = "276px";
    }

    updateDisplay();
}
