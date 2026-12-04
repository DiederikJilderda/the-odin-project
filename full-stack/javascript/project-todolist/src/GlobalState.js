// localStorage.removeItem("globalStates");

// class for global states 
export class GlobalState {
    constructor() {
        this.visible = false;
        this.expanded = false;

        this.colorIndex = 0;
        this.projectColors = [ 
                            "#de9592", 
                            "#dec392",
                            "#96c787",
                            "#87b9c7",
                            "#c99fcc",
                            "#af9fcc"
                        ];

        this.taskList = [];
        this.dashboardTabList = [];

        this.activeTab = null; 
    }
}