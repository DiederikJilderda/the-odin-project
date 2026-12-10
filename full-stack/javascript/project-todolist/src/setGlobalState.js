import { GlobalState } from "./GlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { HighlightTab, ProjectTab } from "./DashboardTab.js";
import { startingProjects } from "./startingProjects.js";
import { startingTasks } from "./startingTasks.js";


// read locally stored global state or set new default state 
export function setGlobalState() {
    let savedState = JSON.parse(localStorage.getItem("globalState")); 

    // create default profile if no saved state present in memory 
    if (savedState === null) {
        const defaultState = new GlobalState();

        defaultState.dashboardTabList.push(
            new HighlightTab("All"),
            new HighlightTab("Due today"),
            new HighlightTab("High priority")
        ); 

        defaultState.activeTab = defaultState.dashboardTabList[0];
        saveGlobalState(defaultState);

        startingProjects();

        return defaultState; 
    }

    // use in memory stored profile  
    else {
        return savedState; 
    }
}