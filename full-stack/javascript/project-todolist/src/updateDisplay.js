import { renderDashboard } from "./renderDashboard.js";
import { renderTasks } from "./renderTasks.js";
import { renderProjectHeader } from "./renderProjectHeader.js";


export function updateDisplay() {
    // clearDashboard();
    // clearTasks(); 

    renderDashboard();
    renderProjectHeader();
    renderTasks();
}

