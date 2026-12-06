import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { ProjectTab } from "./DashboardTab.js";

export function startingProjects() {
    const globalState = readGlobalState(); 

    globalState.dashboardTabList.push(
        new ProjectTab("Home"),
        new ProjectTab("Work"),
        new ProjectTab("Sport")
    );

    globalState.colorIndex = 3; 

    saveGlobalState(globalState);
}
