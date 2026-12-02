export function renderDashboardNumbers(state) {
    // console.log(dashboardTabList);
    for (const tab of state.dashboardTabList) {
        let totalTasks = 0; 

        for (const task of tab.filterTasks()) {
            if (task.completed === false){
                totalTasks++; 
            }
        }

        tab.totalElement.textContent = totalTasks; 
    }
}
