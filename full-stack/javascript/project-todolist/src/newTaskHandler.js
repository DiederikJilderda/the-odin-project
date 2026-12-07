import { readGlobalState } from "./readGlobalState.js"; 
import { saveGlobalState } from "./saveGlobalState.js";
import { Task } from "./Task.js"; 
import { updateDisplay } from "./updateDisplay.js";

export function newTaskHandler() {
    const globalState = readGlobalState(); 
    const dashboardTabList = globalState.dashboardTabList;
    
    const taskTitle = document.querySelector("#title-input").value; 
    const projectName = document.querySelector("#project-input").value;
    const taskProject = dashboardTabList.find( (tab) => tab.projectName === projectName);
    const taskDate = document.querySelector("#due-input").value;
    const taskPriority = document.querySelector("#priority-input").value;
    const taskNotes = document.querySelector("#notes-input").value;

    globalState.taskList.push(
        new Task(taskProject, taskTitle, taskDate, taskPriority, taskNotes)
    );

    saveGlobalState(globalState);
    document.querySelector(".modal-background").remove();
    updateDisplay();
}