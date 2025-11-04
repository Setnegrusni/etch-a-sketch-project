const myContainer = document.querySelector(".container");
let myRow = undefined;
let myCell = undefined;
let mySideQty = 4;

for (let i = 1; i <= mySideQty; i++) {
    myRow = document.createElement("div");
    myRow.classList.add("row");
    myContainer.appendChild(myRow);

    for (let j = 1; j <= mySideQty; j++) {
        myCell = document.createElement("div");
        myCell.classList.add("cell");
        myCell.textContent = "prueba: " + j;
        myRow.appendChild(myCell);
    }
}