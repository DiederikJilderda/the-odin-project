import { filterTasks } from "./filterTasks.js";

export function totalTasks(dashboardTab) {
    const filteredTaskList = filterTasks(dashboardTab); 

    let uncompletedTasks = 0; 
    for (const task of filteredTaskList) {
        if (task.completed === false){
            uncompletedTasks++; 
        }
    }

    return uncompletedTasks;
}