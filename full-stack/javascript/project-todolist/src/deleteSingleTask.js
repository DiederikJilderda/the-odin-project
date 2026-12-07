import { readGlobalState } from "./readGlobalState.js";
import { saveGlobalState } from "./saveGlobalState.js";

export function deleteSingleTask(event, task) {
    const globalState = readGlobalState();

    // delete DOM element 
    event.target.closest(".task-card").remove();

    // delete task object 
    const index = globalState.taskList.findIndex(
        (item) => JSON.stringify(task) === JSON.stringify(item)
    ); 

    globalState.taskList.splice(index, 1);

    saveGlobalState(globalState);
}
