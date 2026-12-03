export function saveGlobalState(state) {    
    localStorage.setItem("globalState", JSON.stringify(state));
}
