import { readGlobalState } from "./readGlobalState.js";

export function renderProjectHeader() {
    const globalState = readGlobalState(); 
    const activeTab = globalState.activeTab;

    const mainTitle = document.querySelector(".main-title");
    mainTitle.textContent = activeTab.projectName; 

    if (activeTab.type === "Project") {
        mainTitle.style.color = activeTab.color;
        mainTitle.style.borderColor = activeTab.color;

    }
    else {
        mainTitle.style.color = "#7f92b3";
        mainTitle.style.borderColor = "#7f92b3";
    }
}
