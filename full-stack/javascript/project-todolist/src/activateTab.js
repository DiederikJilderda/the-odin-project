import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { updateDisplay } from "./updateDisplay.js"; 

export function activateTab(activatedTab) {
    const globalState = readGlobalState(); 
    
    globalState.activeTab = activatedTab; 

    saveGlobalState(globalState);

    updateDisplay();
}

