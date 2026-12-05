import { renderDashboard } from "./renderDashboard.js";
import { clearDashboard } from "./clearDashboard.js";
import { clearTasks } from "./clearTasks.js"; 
import { renderTasks } from "./renderTasks.js";


export function updateDisplay() {
    clearDashboard();
    clearTasks(); 

    renderDashboard();
    renderTasks();
}

