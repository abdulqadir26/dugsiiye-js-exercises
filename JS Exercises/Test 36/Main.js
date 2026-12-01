
const colorPicker = document.querySelector("#colorPicker");
const colorText = document.querySelector("#colorText");
const history = document.querySelector("#history");
const colorBox = document.querySelector("#colorBox");

const clearButton = document.querySelector("#clearHistory");
const resetButton = document.querySelector("#resetColor");

// INPUT EVENT
colorPicker.addEventListener("input", function() {

    const selectedColor = colorPicker.value;

    // Change Color Box Background
    colorBox.style.backgroundColor = selectedColor;

    // Display Selected Color
    colorText.textContent = "Selected Color: " + selectedColor;

    // Add Color to History
    const listItem = document.createElement("li");

    listItem.textContent = selectedColor;

    history.appendChild(listItem);

});


// CLICK EVENT - Clear History
clearButton.addEventListener("click", function() {

    history.innerHTML = "";

    console.log("Color History Cleared!");

});


// CLICK EVENT - Reset Color
resetButton.addEventListener("click", function() {

    colorBox.style.backgroundColor = "white";

    colorPicker.value = "#000000";

    colorText.textContent = "Selected Color: #000000";

});
