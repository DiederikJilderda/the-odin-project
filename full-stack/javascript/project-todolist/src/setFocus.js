export function setFocus(dashboardTab) {
    const dashboardTabs = document.querySelectorAll(".dashboard-tab");
    dashboardTabs.forEach( (tab) => tab.classList.remove("dashboard-tab-active") ); 
    this.dashboardElement.classList.add('dashboard-tab-active');

    activeTab = this; 
    this.renderTasks(); 
}