// Variables
const rows = 16;
const columns = 16;

let rootContainer = document.querySelector('#root-container');

// -------------------------------------------------------------------
// Main stuff

function makeGrid(){
    for(let i=0; i<rows*columns; i++){
        let cell = document.createElement('div');
        cell.classList.add('cell');
        rootContainer.appendChild(cell);
    }
}

makeGrid();