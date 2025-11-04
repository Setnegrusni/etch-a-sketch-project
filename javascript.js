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

const myAllCells = document.querySelectorAll(".cell");

myAllCells.forEach((cell) => {
    cell.addEventListener("mouseover", (e) => {
        setNewColor(e);
    });
});

function setNewColor(myCell) {
    myCell.target.style.background = getRandomColor();
}

function getRandomColor() {
    const myChars = "0123456789ABCDEF";
    let myColor = "#";

    for(let i = 0; i <= 5; i++) {
        myColor = myColor + myChars[Math.floor(Math.random() * 16)];
    }

    return myColor;
}