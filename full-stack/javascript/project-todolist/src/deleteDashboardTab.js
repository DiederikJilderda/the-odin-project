import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { updateDisplay } from "./updateDisplay.js";

export function deleteDashboardTab(dashboardTab, event) {
    const globalState = readGlobalState(); 
    const dashboardTabList = globalState.dashboardTabList;

    if (window.confirm("Are you sure you want to delete this project and all its tasks?")) {
        // delete DOM element 
        const domElement = event.target.closest(".dashboard-tab");
        domElement.remove();

        // delete project-connected tasks 
        const newTaskList = globalState.taskList.filter( (task) => task.project.projectName !== dashboardTab.projectName);
        globalState.taskList = newTaskList; 

        // delete project instance 
        const index = dashboardTabList.findIndex( (item) => item.projectName === dashboardTab.projectName ); 
        dashboardTabList.splice(index, 1);

        saveGlobalState(globalState);
        updateDisplay();
    }
    
    // block tab click function execution 
    event.stopPropagation();

}
