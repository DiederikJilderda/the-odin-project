// import "./styles.css";


import { setGlobalState } from "./setGlobalState.js"; 
import { staticLayout } from "./staticLayout.js";
import { updateDisplay } from "./updateDisplay.js"; 


(function() {
    setGlobalState();
    staticLayout(); 
    updateDisplay();

    popupform();
})();



function popupform() {
    const button = document.querySelector(".button-new-task"); 
    button.click();
}