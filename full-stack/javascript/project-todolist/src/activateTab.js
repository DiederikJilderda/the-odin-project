import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function activateTab(dashboardTab) {
    const globalState = readGlobalState(); 

    const allTabs = document.querySelectorAll(".dashboard-tab");
    allTabs.forEach( (tab) => tab.classList.remove("dashboard-tab-active"));

    dashboardTab.dashboardElement.classList.add('dashboard-tab-active');
    globalState.activeTab = dashboardTab; 

    saveGlobalState(globalState);
}

