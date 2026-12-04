import { readGlobalState } from "./readGlobalState.js";
import { today } from "./today.js";

export function filterTasks(dashboardTab) {
    const taskList = readGlobalState().taskList; 
    // console.log(taskList);
    let filteredTasks = []; 

    if (dashboardTab.type === "Highlight") {
        // All 
        if (dashboardTab.projectName === "All") {
            filteredTasks = taskList;
        }
        
        // Today
        else if (dashboardTab.projectName === "Due today") {
            for (const task of taskList) {
                if (task.due === today()) {
                    filteredTasks.push(task);
                }
            }
        }

        // Priority 
        else if (dashboardTab.projectName === "High priority") {
            for (const task of taskList) {
                if (task.priority === "high") {
                    filteredTasks.push(task);
                }
            }
        }

        return filteredTasks; 
    }

    if (dashboardTab.type === "Project") {
        for (const task of taskList) {
            if (task.project === dashboardTab) {
                filteredTasks.push(task);
            }
        }

        return filteredTasks
    }
}

