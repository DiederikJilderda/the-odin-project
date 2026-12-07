import { renderDashboard } from "./renderDashboard.js";
import { renderTasks } from "./renderTasks.js";


export function updateDisplay() {
    // clearDashboard();
    // clearTasks(); 

    renderDashboard();
    renderTasks();
}

