import { setGlobalState } from "./setGlobalState.js"; 

// let dashboardTabList = globalStates.dashboardTabList; 
// let taskList = globalStates.taskList;

import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";


export class DashboardTab {
    constructor() {
        this.totalElement = null; 
        this.dashboardElement = null; 
    }


    // renderTasks() {
    //     this.clearTasks();
    //     this.updateMainTitle();

    //     const filteredTasks = this.filterTasks();
    //     let allTasks = [];

    //     if (visible === true) {
    //         allTasks = filteredTasks;
    //     }

    //     else {
    //         allTasks = filteredTasks.filter( (task) => task.completed === false);
    //     }

    //     this.createTaskDisplays(taskList);
    //     this.updateDashboardNumbers();
    // }


    // clearTasks() {
    //     const allTasks = document.querySelectorAll(".task-card");
    //     allTasks.forEach( (task) => task.remove());
    // }

    // updateMainTitle() {
    //     const mainTitle = document.querySelector(".main-title");
    //     mainTitle.textContent = this.projectName; 

    //     if (this instanceof ProjectTab) {
    //         mainTitle.style.color = this.color;
    //         mainTitle.style.borderColor = this.color;

    //     }
    //     else {
    //         mainTitle.style.color = "#7f92b3";
    //         mainTitle.style.borderColor = "#7f92b3";
    //     }

    // }

    // createTaskDisplays(filteredTaskList) {
    //     for (const task of filteredTaskList) {
    //         task.createCardDisplay();
    //     } 
    // }
}

export class HighlightTab extends DashboardTab {
    constructor(projectName) {
        super();

        this.projectName = projectName;
        this.type = "Highlight"; 
        this.parentNode = ".dashboard-highlights";
    }
}

export class ProjectTab extends DashboardTab {
    constructor(projectName, color) {
        super();
        
        this.projectName = projectName;
        this.type = "Project"; 
        this.parentNode = ".dashboard-projects";
        this.color = color;
    }
}

