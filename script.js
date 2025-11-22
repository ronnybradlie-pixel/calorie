let foodName = document.getElementById("foodName");
let foodCalories = document.getElementById("foodCalories");
let addBtn = document.getElementById("addBtn");
let foodList = document.getElementById("foodList");
let totalCalories = document.getElementById("totalCalories");
let resetBtn = document.getElementById("resetBtn");

addBtn.addEventListener("click", function() {

    let name = foodName.value;
    let calories = foodCalories.value;

    if (name === "" || calories === "") {
        alert("Please enter food name and calories!");
        return;
    }

    let foodItem = {
        name: name,
        calories: Number(calories)
    };

});

function showFoods() {
    foodList.innerHTML = "";
    let total = 0;
}

delBtn.addEventListener("click", function() {
 foods.splice(i, 1); showFoods();       
})
    
resetBtn.addEventListener("click", function() {
    foods = []; showFoods();          
    totalCalories.innerText = 0;  
})
