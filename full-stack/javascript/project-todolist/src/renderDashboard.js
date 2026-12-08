import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";
import { deleteDashboardTab } from "./deleteDashboardTab.js"; 
import { totalTasks } from "./totalTasks.js";
import { activateTab } from "./activateTab.js";
import { updateDisplay } from "./updateDisplay.js";
import { clearDashboard } from "./clearDashboard.js";


export function renderDashboard() {
    clearDashboard(); 
    
    const globalState = readGlobalState();

    for (const dashboardTab of globalState.dashboardTabList) {
        // query parent element 
        const dashboard = document.querySelector(dashboardTab.parentNode);                      // set parent container 

            // new dashboard tab 
            const newDashboardTab = document.createElement("div");
            newDashboardTab.classList.add("dashboard-tab");

            if (dashboardTab.projectName === globalState.activeTab.projectName) {
                newDashboardTab.classList.add("dashboard-tab-active");
                newDashboardTab.style.border = "2px solid dashboardTab.color"; 
            }

            dashboard.append(newDashboardTab); 

                // append numbers 
                const newRow = document.createElement("div"); 
                newRow.classList.add("row"); 
                newDashboardTab.appendChild(newRow); 

                    const newTasks = document.createElement("div"); 
                    newTasks.setAttribute("title", "Uncompleted tasks");
                    newTasks.classList.add("number-tasks"); 
                    newTasks.textContent = totalTasks(dashboardTab);

                    newRow.append(newTasks); 


                // append project name 
                const newProjectName = document.createElement("div");
                newProjectName.classList.add("dashboard-projectname"); 
                newProjectName.textContent = dashboardTab.projectName; 
                newDashboardTab.append(newProjectName);

        
                // if project: append color picker and delete buttons
                if (dashboardTab.type === "Project") {
                    const inputColor = document.createElement("input"); 
                    inputColor.classList.add("input-project-color");
                    inputColor.setAttribute("type", "color");
                    inputColor.value = dashboardTab.color;


                    // append delete button 
                    const projectDeleteButton = document.createElement("button"); 
                    projectDeleteButton.classList.add("button-delete-project"); 
                    projectDeleteButton.setAttribute("type", "button"); 
                    projectDeleteButton.textContent = "\u00d7"; 

                    newDashboardTab.append(inputColor, projectDeleteButton); 


                    inputColor.addEventListener("click", (event) => {event.stopPropagation()});
                    inputColor.addEventListener("change", () => {   dashboardTab.color = inputColor.value; 
                                                                    saveGlobalState(globalState); 
                                                                    updateDisplay();
                                                                });

                    projectDeleteButton.addEventListener("click", (event) => { deleteDashboardTab(dashboardTab, event)});
                }


        // attach event listeners
        newDashboardTab.addEventListener("click", () => {activateTab(dashboardTab)}); 
        
        saveGlobalState(globalState); 
    }

}
