import { readGlobalState } from "./readGlobalState.js";
import { filterTasks } from "./filterTasks.js";
import { deleteSingleTask } from "./deleteSingleTask.js"; 
import { dynamicProjectDropdown } from "./dynamicProjectDropdown.js";
import { toggleCheckbox } from "./toggleCheckbox.js"; 
import { updateDisplay } from "./updateDisplay.js";
import { renderProjectHeader } from "./renderProjectHeader.js"
import { saveGlobalState } from "./saveGlobalState.js";
import { clearTasks } from "./clearTasks.js"; 
import { today } from "./today.js";

export function renderTasks() {
    clearTasks();
    renderProjectHeader();

    const globalState = readGlobalState(); 
    const activeTab = globalState.activeTab; 

    const renderTaskList = filterTasks(activeTab);

        for (const task of renderTaskList) {
            // updateTaskProject(task);
            const globalState = readGlobalState();

            // query parent container 
            const tasksParent = document.querySelector(".tasks"); 

                // new card 
                let taskProject = globalState.dashboardTabList.find( (item) => item.projectName === task.project.projectName );
                const card = document.createElement("div"); 
                card.classList.add("task-card");
                task.completed ? card.style.borderColor = "#c8c8c8" : card.style.borderColor = taskProject.color;

                    // card header 
                    const header = document.createElement("div");
                    header.classList.add("task-header"); 
                    task.completed ? header.style.backgroundColor = "#c8c8c8" : header.style.backgroundColor = taskProject.color;

                        const checkbox = document.createElement("input");
                        checkbox.setAttribute("type", "checkbox");
                        if (task.completed === true) {
                            checkbox.setAttribute("checked", true); 
                            card.classList.add("completed");
                        }

                        checkbox.addEventListener("click", (event) => {
                                                                        toggleCheckbox(event, task);
                                                                        updateDisplay();
                                                                    }); 

                        const titleInput = document.createElement("input");
                        titleInput.setAttribute("type", "text");
                        titleInput.classList.add("task-title"); 
                        titleInput.value = task.title; 
                        titleInput.addEventListener("keydown",(event) => {
                                                                            if (event.key === "Enter" || event.key === "Escape") {
                                                                            titleInput.blur();}
                                                                        });
                        titleInput.addEventListener("change", () => {   
                                                                        const globalState = readGlobalState();
                                                                        let updateTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item));
                                                                        updateTask.title = titleInput.value; 
                                                                        saveGlobalState(globalState); 
                                                                        updateDisplay();
                                                                    });
                        

                        const deleteButton = document.createElement("button"); 
                        deleteButton.setAttribute("type", "button");
                        deleteButton.classList.add("button-delete-task"); 
                        deleteButton.textContent = "\u00d7";

                        deleteButton.addEventListener("click", (event) => { 
                                                                            deleteSingleTask(event, task); 
                                                                            updateDisplay();
                                                                        });

                    header.append(checkbox, titleInput, deleteButton);

                    if (globalState.expanded === false) {
                        // card content  
                        const content = document.createElement("div"); 
                        content.classList.add("task-content"); 

                            // left column 
                            const left = document.createElement("div"); 

                                // project 
                                const projectUnit = document.createElement("div"); 
                                projectUnit.classList.add("task-unit");

                                    const projectHeader = document.createElement("div"); 
                                    projectHeader.classList.add("task-subheader");
                                    projectHeader.textContent = "Project"; 

                                    const projectInput = dynamicProjectDropdown(task.project); 
                                    projectInput.addEventListener("change", () => {   
                                                                                    const globalState = readGlobalState();
                                                                                    let updateTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item));
                                                                                    updateTask.project = globalState.dashboardTabList.find( (tab) => tab.projectName === projectInput.value); 
                                                                                    saveGlobalState(globalState); 
                                                                                    updateDisplay();
                                                                                });
                                projectUnit.append(projectHeader, projectInput);

                                // date 
                                const dueUnit = document.createElement("div"); 
                                dueUnit.classList.add("task-unit");

                                    const dueHeader = document.createElement("div"); 
                                    dueHeader.classList.add("task-subheader");
                                    dueHeader.textContent = "Due date"; 

                                    const dueInput = document.createElement("input"); 
                                    dueInput.classList.add("task-date");
                                    dueInput.setAttribute("type", "date"); 
                                    dueInput.setAttribute("value", task.due);
                                    if (dueInput.value === today()) {
                                        const taskUnit = dueInput.closest(".task-unit"); 
                                        dueInput.style.fontWeight = "bold";
                                        // taskUnit.style.border ="solid 2px red";

                                        // dueInput.style.color = "black";
                                    }

                                    dueInput.addEventListener("change", () => {   
                                                                                    const globalState = readGlobalState();
                                                                                    let updateTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item));
                                                                                    updateTask.due = dueInput.value; 
                                                                                    saveGlobalState(globalState); 
                                                                                    updateDisplay();
                                                                                });                   
                                dueUnit.append(dueHeader, dueInput);

                                // priority 
                                const priorityUnit = document.createElement("div"); 
                                priorityUnit.classList.add("task-unit");

                                    const priorityHeader = document.createElement("div"); 
                                    priorityHeader.classList.add("task-subheader");
                                    priorityHeader.textContent = "Priority";

                                    const prioritySelect = document.createElement("select");
                                    prioritySelect.classList.add("task-priority");

                                        const optionPriorityLow = document.createElement("option"); 
                                        optionPriorityLow.setAttribute("value", "low");
                                        optionPriorityLow.textContent = "Low";

                                        if (task.priority === "low") {
                                            optionPriorityLow.selected = true;
                                        }

                                        const optionPriorityMedium = document.createElement("option"); 
                                        optionPriorityMedium.setAttribute("value", "medium");
                                        optionPriorityMedium.textContent = "Medium";

                                        if (task.priority === "medium") {
                                            optionPriorityMedium.selected = true;
                                        }

                                        const optionPriorityHigh = document.createElement("option"); 
                                        optionPriorityHigh.setAttribute("value", "high");
                                        optionPriorityHigh.textContent = "High";

                                        if (task.priority === "high") {
                                            optionPriorityHigh.selected = true;
                                        }

                                    prioritySelect.append(optionPriorityLow, optionPriorityMedium, optionPriorityHigh);
                                    prioritySelect.addEventListener("change", () => {
                                                                                        const globalState = readGlobalState();
                                                                                        let updateTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item));
                                                                                        updateTask.priority = prioritySelect.value; 
                                                                                        saveGlobalState(globalState); 
                                                                                        updateDisplay();
                                                                                    });

                                priorityUnit.append(priorityHeader, prioritySelect);

                            left.append(projectUnit, dueUnit, priorityUnit); 

                            // right column 
                            const right = document.createElement("div"); 

                                const notesUnit = document.createElement("div"); 
                                notesUnit.classList.add("task-unit");

                                    const notesHeader = document.createElement("div"); 
                                    notesHeader.classList.add("task-subheader");
                                    notesHeader.textContent = "Notes"; 

                                    const notesInput = document.createElement("textarea");
                                    notesInput.classList.add("task-notes");
                                    notesInput.value = task.notes; 
                                    notesInput.addEventListener("keydown",(event) => {if (event.key === "Enter" && event.shiftKey === false || event.key === "Escape") {
                                                                                        notesInput.blur();}
                                                                                    });
                                    notesInput.addEventListener("change", () => {
                                                                                    const globalState = readGlobalState();
                                                                                    let updateTask = globalState.taskList.find( (item) => JSON.stringify(task) === JSON.stringify(item));
                                                                                    updateTask.notes = notesInput.value; 
                                                                                    saveGlobalState(globalState); 
                                                                                    updateDisplay();
                                                                                });

                                notesUnit.append(notesHeader, notesInput);

                            right.append(notesUnit); 

                        content.append(left, right);
                        card.append(header, content);
                    }
                    else {
                        card.append(header);
                        card.classList.add("task-card-collapsed");
                    }

            tasksParent.append(card);
    }
}