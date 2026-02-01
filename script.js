// Variables
const rows = 16;
const columns = 16;

let rootContainer = document.querySelector('#root-container');

// -------------------------------------------------------------------
// Main stuff

function toggleCellColor(cell){
    if(cell.style.backgroundColor == 'white'){
        cell.style.backgroundColor = 'transparent';
    } else {
        cell.style.backgroundColor = 'white';
    }
}

function createListnerEventForEachCell(cell){
    cell.addEventListener('mouseenter', (e) => {
        e.target.style.border = '1px white solid';
    });

    cell.addEventListener('mouseleave', (e) => {
        e.target.style.border = '1px gray dotted';
    });

    cell.addEventListener('mousedown', (e) => {
        toggleCellColor(e.target);
    });
}

function makeGrid(r=rows, c=columns){
    for(let i=0; i<r*c; i++){
        let cell = document.createElement('div');
        cell.classList.add('cell');
        cell.id = `${Math.floor(i/16)}-${i%16}`;
        rootContainer.appendChild(cell);

        createListnerEventForEachCell(cell);
    }
}

makeGrid();