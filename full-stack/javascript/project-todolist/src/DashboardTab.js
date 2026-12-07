import { selectProjectColor } from "./selectProjectColor.js"; 
import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export class DashboardTab {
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
    constructor(projectName) {
        super();

        this.projectName = projectName;
        this.type = "Project"; 
        this.parentNode = ".dashboard-projects";
        this.color = selectProjectColor();
    }
}