export function sortTasks(tasks) {
    return tasks.sort( (a,b) => a.due - b.due ); 
}