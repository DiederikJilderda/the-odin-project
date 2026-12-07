import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";
import { updateDisplay } from "./updateDisplay.js";

export function toggleCheckbox(event, task) {
    const globalState = readGlobalState(); 

    const updatedTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item) ); 
    // console.log(event.target);
    // console.log(task);

    const card = event.target.closest(".task-card"); 
    // console.log(card);

    // console.log("toggled!");

    if (task.completed === true) {
        event.target.checked = false; 
        updatedTask.completed = false; 
        card.classList.remove("completed"); 
    }

    else {
        event.target.checked = true; 
        updatedTask.completed = true; 
        card.classList.add("completed"); 
    }

    saveGlobalState(globalState);
    updateDisplay();
}
