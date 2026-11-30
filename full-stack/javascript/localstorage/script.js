peopleList = loadData();

class Person {
    constructor(name, age) {
        this.name = name; 
        this.age = age;

        peopleList.push(this);
        saveData();
    }

    greeting() {
        console.log("Hello" + this.name);
    }

    changeAge(newAge) {
        this.age = newAge; 
        console.log("Age changed to " + this.age);

        saveData();
    }
}

function saveData() {
    localStorage.removeItem("peopleList");
    localStorage.setItem("peopleList", JSON.stringify(peopleList));
}

function loadData() {
    let list = JSON.parse(localStorage.getItem("peopleList"));
    return list === null ? [] : list;
}


// new Person("Mark", 33);
// new Person("Charlotte", 25);