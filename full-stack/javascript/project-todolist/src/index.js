// import "./styles.css";


import { setGlobalStates } from "./setGlobalStates.js"; 
import { staticLayout } from "./staticLayout.js";
import { renderDashboard } from "./renderDashboard.js";


(function() {
    setGlobalStates();

    staticLayout(); 
    renderDashboard();
})();