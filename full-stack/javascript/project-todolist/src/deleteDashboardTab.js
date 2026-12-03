import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalStates } from "./readGlobalStates.js";

export function deleteDashboardTab(dashboardTab, event) {
    const globalStates = readGlobalStates(); 
    let dashboardTabList = globalStates.dashboardTabList;

    if (window.confirm("Are you sure you want to delete this project?")) {
        // delete DOM element 
        dashboardTab.dashboardElement.remove();

        // delete class instance 
        const index = dashboardTabList.indexOf(dashboardTab); 
        console.log(index);
        dashboardTabList.splice(index, 1);

        // delete underlying tasks 
        // dashboardTab.deleteTasks(); 

        // // set focus to today tab if on project tab 
        // if (this === activeTab) {
        //     dashboardTabList[0].setFocus();
        // }
        // // otherwise update display 
        // else {
        //     globalStates.activeTab.renderTasks();
        // }
    }
    
    // block tab click function execution 
    event.stopPropagation();

    saveGlobalState(globalStates);
}