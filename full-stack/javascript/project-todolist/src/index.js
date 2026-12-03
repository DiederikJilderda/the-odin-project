// import "./styles.css";


import { setGlobalState } from "./setGlobalState.js"; 
import { staticLayout } from "./staticLayout.js";
import { renderDashboard } from "./renderDashboard.js";

import { dummyTasks } from "./dummyTasks.js";


(function() {
    setGlobalState();
    dummyTasks();

    staticLayout(); 
    renderDashboard();
})();