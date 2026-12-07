import { today } from "./today.js";

export class Task {
    constructor(project, title, due, priority, notes) {
        this.project = project; 
        this.title = title; 
        due === "" ? this.due = today() : this.due = due; 
        this.priority = priority; 
        this.notes = notes; 
        this.completed = false; 
    }
}
