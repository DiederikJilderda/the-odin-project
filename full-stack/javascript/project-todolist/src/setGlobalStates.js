import { GlobalStates } from "./GlobalStates.js"; 
import { initialiseHighlightTabs } from "./initialiseHighlightTabs.js";
import { saveGlobalState } from "./saveGlobalState.js";

// read locally stored global states or set new default states 
export function setGlobalStates() {
    let savedStates = JSON.parse(localStorage.getItem("globalStates")); 

    // create default profile if no saved state present in memory 
    if (savedStates === null) {
        // create default state object 
        const defaultState = new GlobalStates();

        initialiseHighlightTabs(defaultState);
        saveGlobalState(defaultState);

        return defaultState; 
    }

    // use in memory stored profile  
    else {
        // console.log(savedStates);
        return savedStates; 
    }
}