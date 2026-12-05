import { ProjectTab } from "./DashboardTab.js";
import { selectProjectColor } from "./selectProjectColor.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";


export function newProjectHandler(projectName) {
    const newProject = new ProjectTab(projectName);

    const globalState = readGlobalState();
    globalState.dashboardTabList.push(newProject); 
    saveGlobalState(globalState);
}
