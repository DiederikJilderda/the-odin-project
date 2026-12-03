import { ProjectTab } from "./DashboardTab.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";


export function newProjectHandler(projectName) {
    const globalState = readGlobalState();

    const color = globalState.projectColors[globalState.colorIndex]; 
    globalState.colorIndex++;
    if (globalState.colorIndex > 5) {
        globalState.colorIndex = 0;
    }

    const newProject = new ProjectTab(projectName, color);
    globalState.dashboardTabList.push(newProject); 
    saveGlobalState(globalState);
}

