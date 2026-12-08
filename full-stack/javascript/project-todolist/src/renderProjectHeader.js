import { readGlobalState } from "./readGlobalState.js";

export function renderProjectHeader() {
    const globalState = readGlobalState(); 
    const activeTab = globalState.activeTab;

    const colorTab = globalState.dashboardTabList.find( (item) => item.projectName === activeTab.projectName );

    const mainTitle = document.querySelector(".main-title");
    mainTitle.textContent = colorTab.projectName; 

    if (activeTab.type === "Project") {
        mainTitle.style.color = colorTab.color;
        mainTitle.style.borderColor = colorTab.color;

    }
    else {
        mainTitle.style.color = "#7f92b3";
        mainTitle.style.borderColor = "#7f92b3";
    }
}
