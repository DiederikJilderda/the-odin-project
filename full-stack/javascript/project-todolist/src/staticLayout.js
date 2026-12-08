// import logoImg from "./images/logo.png";
// import highlightsImg from "./images/user.png";
// import projectsImg from "./images/projects.png";
// import expandImg from "./images/expanded.png";
// import collapseImg from "./images/collapsed.png"; 
// import hiddenImg from "./images/visibility/hidden grey200.png";
// import visibleImg from "./images/visibility/visible grey70.png";
// import sortedImg from "./images/today70.png";
// import unsortedImg from "./images/today200.png";



// Import images 
const logoImg = "./images/logo.png";
const highlightsImg = "./images/user.png";
const projectsImg = "./images/projects.png";

const expandImg = "./images/expanded.png";
const collapseImg = "./images/collapsed.png"; 

const hiddenImg = "./images/visibility/hidden grey200.png";
const visibleImg = "./images/visibility/visible grey70.png";

const sortedImg = "./images/today70.png";
const unsortedImg = "./images/today200.png";

const expandIcons = [expandImg, collapseImg];
const visibilityIcons = [hiddenImg, visibleImg]; 
const sortedIcons = [unsortedImg, sortedImg]; 



// Import event functions 
import { saveGlobalState } from "./saveGlobalState.js";
import { readGlobalState } from "./readGlobalState.js";

import { toggleExpand } from "./toggleExpand.js"; 
import { toggleVisibility } from "./toggleVisibility.js"; 
import { toggleSorted } from "./toggleSorted.js"

import { newProjectHandler } from "./newProjectHandler.js";
import { updateDisplay } from "./updateDisplay.js";
import { taskFormPopup } from "./taskFormPopup.js";

import { today } from "./today.js";



export function staticLayout() { 
    const globalState = readGlobalState();

    const body = document.querySelector("body"); 

    // Sidebar 
        const sidebar = document.createElement("div"); 
        sidebar.classList.add("sidebar"); 

        // Logo 
            const logo = document.createElement("img"); 
            logo.src = logoImg;
        
        // Dashboard 
            const dashboard = document.createElement("div"); 
            dashboard.classList.add("dashboard");

            // Highlights 
                const dashboardHighlights = document.createElement("div");
                dashboardHighlights.classList.add("dashboard-highlights");

                    const rowHighlights = document.createElement("div");
                    rowHighlights.classList.add("row");

                        const highlights = document.createElement("img");
                        highlights.src = highlightsImg;
                        highlights.classList.add("icon");

                        const highlightsHeader = document.createElement("div");
                        highlightsHeader.classList.add("dashboard-header");
                        highlightsHeader.textContent = "Highlights"; 

                    rowHighlights.append(highlights, highlightsHeader);
                
                dashboardHighlights.append(rowHighlights);
            
            //Projects 
                const dashboardProjects = document.createElement("div");
                dashboardProjects.classList.add("dashboard-projects");

                    const rowProjects = document.createElement("div");
                    rowProjects.classList.add("row");

                        const projects = document.createElement("img");
                        projects.src = projectsImg;
                        projects.classList.add("icon");

                        const projectsHeader = document.createElement("div");
                        projectsHeader.classList.add("dashboard-header");
                        projectsHeader.textContent = "Categories"; 

                    rowProjects.append(projects, projectsHeader);

                dashboardProjects.append(rowProjects);

            dashboard.append(dashboardHighlights, dashboardProjects);

        //New project input 
            const newProjectRow = document.createElement("div");
            newProjectRow.classList.add("new-project-row"); 

                const newProjectInput = document.createElement("input"); 
                newProjectInput.type = "text"; 
                newProjectInput.id = "input-new-project"; 
                newProjectInput.setAttribute("placeholder", "Add category");
                newProjectInput.addEventListener("keydown", (event) => {
                    if (event.key === "Enter") {
                        newProjectButton.click();
                    }

                    if (event.key === "Escape") {
                        newProjectInput.blur(); 
                        newProjectInput.value = "";
                    }
                });

                const newProjectButton = document.createElement("button");
                newProjectButton.type = "button";
                newProjectButton.classList.add("button-new-project");
                newProjectButton.textContent = "+";
                newProjectButton.addEventListener("click", () => {
                    if (newProjectInput.value === "") {
                        newProjectInput.focus();
                    }

                    else {
                        const newProjectName = newProjectInput.value;
                        if (readGlobalState().dashboardTabList.some( (tab) => tab.projectName.toLowerCase() === newProjectName.toLowerCase())) {
                            alert("Please use a unique project name");
                        }

                        else {
                            newProjectHandler(newProjectName);
                            updateDisplay();
                        }
                        
                        newProjectInput.value = "";
                    }
                }); 

            newProjectRow.append(newProjectInput, newProjectButton);

        sidebar.append(logo, dashboard, newProjectRow);

    // Main element 
        const main = document.createElement("div"); 
        main.classList.add('main'); 

            const mainTitle = document.createElement("div");
            mainTitle.classList.add("main-title"); 
            // mainTitle.textContent = "Home";                                               // remove main title  

            const mainLegend = document.createElement("div"); 
            mainLegend.classList.add("main-legend");
            
                // buttons 
                const mainKey = document.createElement("div"); 
                mainKey.classList.add("main-key"); 

                    const expand = document.createElement("img");
                    globalState.expanded === true ? expand.src = expandIcons[1] : expand.src = expandIcons[0];
                    globalState.expanded === true ? expand.title = "Expand tasks" :  expand.title = "Collapse tasks"; 
                    expand.classList.add("expand");
                    expand.addEventListener("click", () => toggleExpand());

                    const visible = document.createElement("img");
                    globalState.visible === false ? visible.src = visibilityIcons[0] : visible.src = visibilityIcons[1];
                    globalState.visible === false ? visible.title = "Show completed tasks" : visible.title = "Hide completed tasks"; 
                    visible.classList.add("visibility");
                    visible.addEventListener("click", () => toggleVisibility());

                    const sortByDate = document.createElement("img");
                    globalState.sorted === false ? sortByDate.src = sortedIcons[0] : sortByDate.src = sortedIcons[1]; 
                    sortByDate.setAttribute("title", "Sort by due date"); 
                    sortByDate.classList.add("sort-by-date");
                    sortByDate.addEventListener("click", () => toggleSorted()); 


                mainKey.append(expand, visible, sortByDate);

                // Today date 
                const todayDate = document.createElement("div"); 
                todayDate.classList.add("main-date");
                todayDate.textContent = "Today: " + today(); 
            
            mainLegend.append(mainKey);


            const mainTasks = document.createElement("div"); 
            mainTasks.classList.add("tasks"); 

            const newTaskRow = document.createElement("div");
            newTaskRow.classList.add("new-task-row");

                const newTaskButton = document.createElement("button");
                newTaskButton.type = "button"; 
                newTaskButton.classList.add("button-new-task");
                newTaskButton.textContent = "+"; 
                newTaskButton.addEventListener("click", () => taskFormPopup());
            
            newTaskRow.append(newTaskButton);

        main.append(mainTitle, mainLegend, mainTasks, newTaskRow);

    body.append(sidebar, main);
}
