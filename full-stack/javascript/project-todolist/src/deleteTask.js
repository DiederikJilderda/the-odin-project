import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function deleteTask(event, task) {
    const globalState = readGlobalState();

    // delete DOM element 
    event.target.closest(".task-card").remove();

    // delete task object 
    const index = globalState.taskList.indexOf(task); 
    globalState.taskList.splice(index, 1);

    saveGlobalState(globalState);
}
