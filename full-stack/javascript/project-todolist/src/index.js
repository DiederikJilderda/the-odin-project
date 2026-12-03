// import "./styles.css";


import { setGlobalState } from "./setGlobalState.js"; 
import { readGlobalState } from "./readGlobalState.js";
import { staticLayout } from "./staticLayout.js";
import { renderDashboard } from "./renderDashboard.js";
import { activateTab } from "./activateTab.js";
import { renderTasks } from "./renderTasks.js";


(function() {
    setGlobalState();

    staticLayout(); 
    renderDashboard();

    // activateTab(readGlobalState().activeTab);
    renderTasks(readGlobalState().dashboardTabList[0]);
})();

