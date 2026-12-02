// import "./styles.css";


// import { initialiseGlobalStates } from "./globalStates.js"; 
// let globalStates = initialiseGlobalStates();

// import { storage } from "./storage.js";

// import { DashboardTab, HighlightTab, ProjectTab } from "./class-tab.js";
// import { Task } from "./class-task.js";

// import { globalStates } from "./states.js";

// import { newProjectHandler } from "./handler-project.js"; 
// import { newTaskHandler } from "./handler-task.js";
// import { taskFormPopup } from "./popup.js"; 

// import { today } from "./today.js";
// import { dynamicProjectDropdown } from "./dynamic-dropdown.js";

// import { toggleExpand } from "./toggle-expand.js"; 
// import { toggleVisibility } from "./toggle-visibility.js";



import { setGlobalStates } from "./setGlobalStates.js"; 
import { staticLayout } from "./staticLayout.js";
import { renderDashboard } from "./renderDashboard.js";
import { newProjectHandler } from "./newProjectHandler.js";
import { ProjectTab } from "./DashboardTab.js";
import { renderDashboardNumbers } from "./renderDashboardNumbers.js"


(function() {
    const globalStates = setGlobalStates();
    staticLayout(globalStates); 

    renderDashboard(globalStates);
    // renderDashboardNumbers(globalStates);
})();