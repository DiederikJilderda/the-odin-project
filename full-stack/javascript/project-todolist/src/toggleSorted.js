import sortedImg from "./images/today70.png";
import unsortedImg from "./images/today200.png";

// const sortedImg = "./images/today70.png";
// const unsortedImg = "./images/today200.png";
const sortedIcons = [unsortedImg, sortedImg]; 

import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { updateDisplay } from "./updateDisplay.js";

export function toggleSorted() {
    const globalState = readGlobalState(); 
    const sortButton = document.querySelector(".sort-by-date"); 

    if (globalState.sorted === true) {
        globalState.sorted = false; 
        sortButton.src = sortedIcons[0];
    }

    else {
        globalState.sorted = true;
        sortButton.src = sortedIcons[1];
    }

    saveGlobalState(globalState);

    updateDisplay();
}

