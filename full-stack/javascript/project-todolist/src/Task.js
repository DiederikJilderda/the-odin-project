import { today } from "./today.js";

export class Task {
    constructor(project, title, due, priority, notes) {
        this.project = project; 
        this.title = title; 
        this.due = due; 

        if (this.due === "") {
            console.log(today());
            this.due = today();
        }

        this.priority = priority; 
        this.notes = notes; 
        this.completed = false; 
    }
}
