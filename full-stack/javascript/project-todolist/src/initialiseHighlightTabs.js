import { HighlightTab } from "./DashboardTab.js";

export function initialiseHighlightTabs(defaultState) {
    defaultState.dashboardTabList.push(
        new HighlightTab("All"),
        new HighlightTab("Due today"),
        new HighlightTab("High priority")
    ); 

    defaultState.activeTab = defaultState.dashboardTabList[0];
}
