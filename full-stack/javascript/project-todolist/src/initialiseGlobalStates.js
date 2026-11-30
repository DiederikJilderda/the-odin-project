import { saveGlobalState } from "./saveGlobalState.js";
import { GlobalStates } from "./GlobalStates.js"; 

// read locally stored global states or set new default states 
export function initialiseGlobalStates() {
    let savedStates = JSON.parse(localStorage.getItem("globalStates")); 

    // create default profile if no saved state present in memory 
    if (savedStates === null) {
        // create default state object 
        const defaultState = new GlobalStates();

        // create default highlight tabs 

        saveGlobalState(defaultState);

        return defaultState; 
    }

    // use in memory stored profile  
    else {
        return savedStates; 
    }
}