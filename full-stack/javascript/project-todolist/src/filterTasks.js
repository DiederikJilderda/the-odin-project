import { readGlobalState } from "./readGlobalState.js";
import { today } from "./today.js";

export function filterTasks(activeTab) {
    const globalState = readGlobalState();

    const visible = globalState.visible; 

    let taskList = globalState.taskList; 
    if (visible === true) {
        taskList = taskList.filter( (item) => item.completed === true);
    }
    
    let filteredTasks = []; 

    if (activeTab.type === "Highlight") {
        // All 
        if (activeTab.projectName === "All") {
            filteredTasks = taskList;
        }
        
        // Today
        else if (activeTab.projectName === "Due today") {
            for (const task of taskList) {
                if (task.due === today()) {
                    filteredTasks.push(task);
                }
            }
        }

        // Priority 
        else if (activeTab.projectName === "High priority") {
            for (const task of taskList) {
                if (task.priority === "high") {
                    filteredTasks.push(task);
                }
            }
        }

        return filteredTasks; 
    }

    if (activeTab.type === "Project") {
        for (const task of taskList) {
            if (task.project.projectName === activeTab.projectName) {
                filteredTasks.push(task);
            }
        }

        return filteredTasks
    }

}

