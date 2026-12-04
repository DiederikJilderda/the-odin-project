import { GlobalState } from "./GlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { HighlightTab } from "./DashboardTab.js";
import { activateTab } from "./activateTab.js";

import { Task } from "./Task.js";
import { today } from "./today.js"; 

// read locally stored global state or set new default state 
export function setGlobalState() {
    let savedState = JSON.parse(localStorage.getItem("globalState")); 

    // create default profile if no saved state present in memory 
    if (savedState === null) {
        let defaultState = new GlobalState();

        defaultState.dashboardTabList.push(
            new HighlightTab("All"),
            new HighlightTab("Due today"),
            new HighlightTab("High priority")
        ); 

        saveGlobalState(defaultState);


        // defaultState.activeTab = defaultState.dashboardTabList[0];

        activateTab(defaultState.dashboardTabList[0]);

        console.log(defaultState.activeTab);

        saveGlobalState(defaultState);
        return defaultState; 
    }

    // use in memory stored profile  
    else {
        // console.log("savedstate activetab is " + savedState.activeTab);
        return savedState; 
    }
}