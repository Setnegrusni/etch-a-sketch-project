const myContainer = document.querySelector(".container");
const myButton = document.querySelector("#grid-size");

let myRow = undefined;
let myCell = undefined;

myButton.addEventListener("click", () => {
    let mySideQty = parseInt(prompt("Ingresa el tamaño del pad (1-100): "));
    myContainer.innerHTML = ""; //Vacía todo el contenido para crear el nuevo
    createPad(mySideQty);
})

function createPad(myGridSize) {
    if (myGridSize > 0 && myGridSize <= 100) {
        //Crea el pad
        for (let i = 1; i <= myGridSize; i++) {
            myRow = document.createElement("div");
            myRow.classList.add("row");
            myContainer.appendChild(myRow);

            for (let j = 1; j <= myGridSize; j++) {
                myCell = document.createElement("div");
                myCell.classList.add("cell");
                myRow.appendChild(myCell);
            }
        }

        //Selecciona las celdas una vez que existen (existen después del ciclo for)
        const myAllCells = document.querySelectorAll(".cell");

        //Pone un color a cada una de las celdas
        myAllCells.forEach((cell) => {
            cell.addEventListener("mouseover", (e) => {
                setNewColor(e);
            });
        });
    } else alert("Ingrese un número válido entre 1 y 100");
}

//Asigna el color a la celda
function setNewColor(myCell) {
    myCell.target.style.background = getRandomColor();
}

//Genera un color aleatorio
function getRandomColor() {
    const myChars = "0123456789ABCDEF";
    let myColor = "#";

    for (let i = 0; i <= 5; i++) {
        myColor = myColor + myChars[Math.floor(Math.random() * 16)];
    }

    return myColor;
}