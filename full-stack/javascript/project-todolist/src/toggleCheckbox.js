import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function toggleCheckbox(event) {
    const globalState = readGlobalState(); 

    saveGlobalState(globalState);
}



    // method: checkbox toggle 
    // checkboxToggle(event, card) {
    //     if (this.completed === true) {
    //         event.target.checked = false; 
    //         card.classList.remove("completed"); 
    //         this.completed = false; 
    //     }

    //     else {
    //         event.target.checked = true; 
    //         card.classList.add("completed"); 
    //         this.completed = true; 
    //     }
        
    //     activeTab.updateDashboardNumbers();
    //     activeTab.renderTasks();
    // }