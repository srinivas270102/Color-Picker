let colorPickerElement = document.getElementById("colorPickerContainer");
let selectColorHexCodeElement = document.getElementById("selectedColorHexCode");

function sandColor() {
    colorPickerElement.style.backgroundColor = "#e0e0e0";
    selectColorHexCodeElement.textContent = "#e0e0e0";
}

function greenColor() {
    colorPickerElement.style.backgroundColor = "#6fcf97";
    selectColorHexCodeElement.textContent = "#6fcf97";
}

function blueColor() {
    colorPickerElement.style.backgroundColor = "#56ccf2";
    selectColorHexCodeElement.textContent = "#56ccf2";
}

function violetColor() {
    colorPickerElement.style.backgroundColor = "#bb6bd9";
    selectColorHexCodeElement.textContent = "#bb6bd9";
}
