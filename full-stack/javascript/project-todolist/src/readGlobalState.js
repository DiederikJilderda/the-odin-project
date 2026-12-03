export function readGlobalState() {
    return JSON.parse(localStorage.getItem("globalState"));
}