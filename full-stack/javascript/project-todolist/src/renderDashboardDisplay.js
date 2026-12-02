function renderDashboardDisplay(dashboardTab) {
    // query parent element 
    const dashboard = document.querySelector(parentNode);                      // set parent container 

        // new dashboard tab 
        const newDashboardTab = document.createElement("div");
        newDashboardTab.classList.add("dashboard-tab");
        this.dashboardElement = newDashboardTab; 
        dashboard.append(newDashboardTab); 


            // append numbers 
            const newRow = document.createElement("div"); 
            newRow.classList.add("row"); 
            newDashboardTab.appendChild(newRow); 

            const newTasks = document.createElement("div"); 
            newTasks.setAttribute("title", "Uncompleted tasks");
            newTasks.classList.add("number-tasks"); 
            this.totalElement = newTasks; 
            // this.updateDashboardNumbers();                                                // update dashboard numbers

            newRow.append(newTasks); 


    // append project name 
    const newProjectName = document.createElement("div");
    newProjectName.classList.add("dashboard-projectname"); 
    newProjectName.textContent = this.projectName; 
    newDashboardTab.append(newProjectName);

    
    // append color picker 
    if (this instanceof ProjectTab) {
        const inputColor = document.createElement("input"); 
        inputColor.classList.add("input-project-color");
        inputColor.setAttribute("type", "color");
        inputColor.value = this.color;
        newDashboardTab.append(inputColor); 

        inputColor.addEventListener("click", (event) => {event.stopPropagation()});
        inputColor.addEventListener("change", () => {this.color = inputColor.value; 
                                                        activeTab.renderTasks();
                                                    });
    }


    // append delete button 
    if (this instanceof ProjectTab) {
        const projectDeleteButton = document.createElement("button"); 
        projectDeleteButton.classList.add("button-delete-project"); 
        projectDeleteButton.setAttribute("type", "button"); 
        projectDeleteButton.textContent = "\u00d7"; 

        newDashboardTab.append(projectDeleteButton); 

        projectDeleteButton.addEventListener("click", (event) => {  this.deleteDashboardTab(event)
                                                                    }
                                                                    );
    }

    // attach event listeners
    newDashboardTab.addEventListener("click", (event) => this.setFocus(event)); 
}

export function renderDashboards(globalStates) {
    const dashboardTabList = globalStates.dashboardTabList; 

    for (const tab of dashboardTabList) {
        renderDashboardDisplay(tab);
    }
}