import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function deleteProjectTasks(dashboardTab) {
    const globalState = readGlobalState(); 
    const taskList = [];

    // for (const task of globalState.taskList) {
    //     if (task.project.projectName === dashboardTab.projectName) {
    //         const index = globalState.taskList.findIndex( (item) => task.project === item.project ); 
    //         globalState.taskList.splice(index,1); 
    //     }
    // }


    // for (let i = globalState.taskList.length-1; i>0; i--) {
    //     if (globalState.taskList[i].project.projectName === dashboardTab.projectName) {
    //         globalState.taskList.splice(i,1);
    //     }
    // }

    // for (const task of taskList) {

    // }

    globalState.taskList = []; 

    saveGlobalState(globalState);
}

