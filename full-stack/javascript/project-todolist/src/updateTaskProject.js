import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function updateTaskProject(task) {
    const globalState = readGlobalState();

    for (const tab of globalState.dashboardTabList) {
        if (tab.projectName === task.project.projectName) {
            task.project = tab; 
        }
    }

    saveGlobalState(globalState); 
}
