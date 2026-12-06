import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

import { clearDashboard } from "./clearDashboard.js";
import { renderDashboard } from "./renderDashboard.js";
import { Task } from "./Task.js"; 

export function dummyTasks() {
    const globalState = readGlobalState(); 

    // globalState.taskList.push (
    //     new Task(globalState.dashboardTabList[3], "Task 01", "", "high", "Add notes"), 
    //     new Task(globalState.dashboardTabList[4], "Task 02", "", "low", "Add notes"), 
    //     new Task(globalState.dashboardTabList[4], "Task 03", "", "medium", "Add notes"), 
    //     new Task(globalState.dashboardTabList[4], "Task 04", "", "high", "Add notes"), 
    //     new Task(globalState.dashboardTabList[4], "Task 05", "", "low", "Add notes")
    // );


    // saveGlobalState(globalState);
    // renderDashboard();

    console.log(globalState.activeTab.color);
}