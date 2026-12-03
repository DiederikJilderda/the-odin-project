import { today } from "./today.js";

export class Task {
    constructor(project, title, due, priority, notes) {
        this.project = project;             // object 
        this.title = title; 
        this.due = due; 

        if (this.due === "") {
            this.due = today();
        }

        this.priority = priority; 
        this.notes = notes; 
        this.completed = false; 

        // taskList.push(this);
        // activeTab.renderTasks();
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
}