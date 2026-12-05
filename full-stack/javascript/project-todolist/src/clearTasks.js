export function clearTasks() {
    const allTasks = document.querySelectorAll(".task-card");
    allTasks.forEach( (task) => task.remove());
}
