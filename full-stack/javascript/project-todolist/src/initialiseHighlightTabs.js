import { HighlightTab } from "./DashboardTab.js";

export function initialiseHighlightTabs(state) {
    globalStates.dashboardTabList.push(
        new HighlightTab("All"),
        new HighlightTab("Due today"),
        new HighlightTab("High priority")
    ); 

    saveGlobalState(state);
}
