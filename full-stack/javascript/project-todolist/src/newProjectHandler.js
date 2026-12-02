// dashboardtablist 

// import tab list 
// import colors 


import { ProjectTab } from "./DashboardTab.js";
import { renderDashboard } from "./renderDashboard.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { clearDashboard } from "./clearDashboard.js";


export function newProjectHandler(name, state) { 
    const color = state.projectColors[state.colorIndex]; 
    state.colorIndex++;
    if (state.colorIndex > 5) {
        state.colorIndex = 0;
    }

    const newProject = new ProjectTab(name, color); 
    state.dashboardTabList.push(newProject); 

    saveGlobalState(state); 

    clearDashboard(); 
    renderDashboard(state);
}