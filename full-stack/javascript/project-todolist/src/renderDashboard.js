import { ProjectTab } from "./DashboardTab.js";

function renderDashboardTab(dashboardTab) {
    // query parent element 
    const dashboard = document.querySelector(dashboardTab.parentNode);                      // set parent container 

        // new dashboard tab 
        const newDashboardTab = document.createElement("div");
        newDashboardTab.classList.add("dashboard-tab");
        dashboardTab.dashboardElement = newDashboardTab; 
        dashboard.append(newDashboardTab); 


            // append numbers 
            const newRow = document.createElement("div"); 
            newRow.classList.add("row"); 
            newDashboardTab.appendChild(newRow); 

            const newTasks = document.createElement("div"); 
            newTasks.setAttribute("title", "Uncompleted tasks");
            newTasks.classList.add("number-tasks"); 
            dashboardTab.totalElement = newTasks; 
            // dashboardTab.updateDashboardNumbers();                                                // update dashboard numbers

            newRow.append(newTasks); 


    // append project name 
    const newProjectName = document.createElement("div");
    newProjectName.classList.add("dashboard-projectname"); 
    newProjectName.textContent = dashboardTab.projectName; 
    newDashboardTab.append(newProjectName);

    
    // append color picker 
    if (this instanceof ProjectTab) {
        const inputColor = document.createElement("input"); 
        inputColor.classList.add("input-project-color");
        inputColor.setAttribute("type", "color");
        inputColor.value = dashboardTab.color;
        newDashboardTab.append(inputColor); 

        inputColor.addEventListener("click", (event) => {event.stopPropagation()});
        inputColor.addEventListener("change", () => {dashboardTab.color = inputColor.value; 
                                                        activeTab.renderTasks();
                                                    });
    }


    // append delete button 
    if (dashboardTab instanceof ProjectTab) {
        const projectDeleteButton = document.createElement("button"); 
        projectDeleteButton.classList.add("button-delete-project"); 
        projectDeleteButton.setAttribute("type", "button"); 
        projectDeleteButton.textContent = "\u00d7"; 

        newDashboardTab.append(projectDeleteButton); 

        projectDeleteButton.addEventListener("click", (event) => {  dashboardTab.deleteDashboardTab(event)
                                                                    }
                                                                    );
    }

    // attach event listeners
    newDashboardTab.addEventListener("click", (event) => dashboardTab.setFocus(event)); 
}

export function renderDashboard(globalStates) {
    for (const tab of globalStates.dashboardTabList) {
        renderDashboardTab(tab);
    }
}