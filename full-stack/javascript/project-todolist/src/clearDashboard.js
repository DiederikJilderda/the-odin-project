export function clearDashboard() {
    const allTabs = document.querySelectorAll(".dashboard-tab");
    allTabs.forEach( (tab) => tab.remove());
}