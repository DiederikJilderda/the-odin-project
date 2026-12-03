import { ProjectTab } from "./DashboardTab.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalStates } from "./readGlobalStates.js";


export function newProjectHandler(name) {
    const globalState = readGlobalStates();

    const color = state.projectColors[state.colorIndex]; 
    state.colorIndex++;
    if (state.colorIndex > 5) {
        state.colorIndex = 0;
    }

    state.dashboardTabList.push(new ProjectTab(name, color)); 

    saveGlobalState(globalState); 
}