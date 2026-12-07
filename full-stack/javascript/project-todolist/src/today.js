export function today() {
    const getDate = new Date();

    const year = getDate.getFullYear(); 

    let month = getDate.getMonth()+1; 
    if (month < 10) {
        month = "0" + month; 
    }

    let day = getDate.getDate(); 
    if (day < 10) {
        day = "0" + day; 
    }

    const today = year + "-" + month + "-" + day;
    
    return today; 
}