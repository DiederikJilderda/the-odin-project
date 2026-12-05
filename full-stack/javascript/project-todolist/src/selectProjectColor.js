import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function selectProjectColor() {
    const globalState = readGlobalState(); 

    console.log(globalState.colorIndex);

    const projectColor = globalState.projectColors[globalState.colorIndex]; 

    globalState.colorIndex++;
    if (globalState.colorIndex > 5) {
        globalState.colorIndex = 0;
    }

    saveGlobalState(globalState); 

    return projectColor; 
}

