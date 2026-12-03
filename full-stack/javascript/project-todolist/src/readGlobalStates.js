export function readGlobalStates() {
    return JSON.parse(localStorage.getItem("globalStates"));
}