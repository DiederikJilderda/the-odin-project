import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function deleteProjectTasks(dashboardTab) {
    const globalState = readGlobalState(); 

    const newTaskList = globalState.taskList.filter( (task) => task.project.projectName !== dashboardTab.projectName);

    globalState.taskList = newTaskList; 
    saveGlobalState(globalState);
}

