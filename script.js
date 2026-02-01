// Variables
const rows = 16;
const columns = 16;

let rootContainer = document.querySelector('#root-container');
let btn = document.querySelector('#changeDim');

let mouseDowned = false;
let mouseBtn = -1;

// -------------------------------------------------------------------
// Functions

function drawCellColor(cell){
    if(mouseBtn === -1) return;

    if(mouseBtn==2){
        cell.style.backgroundColor = 'transparent';
    } else if(mouseBtn===0) {
        cell.style.backgroundColor = 'white';
    }
}

function createListnerEventForEachCell(cell){
    cell.addEventListener('mouseenter', (e) => {
        e.target.style.border = '1px white solid';
        drawCellColor(cell);
    });

    cell.addEventListener('mouseleave', (e) => {
        e.target.style.border = '1px gray dotted';
        drawCellColor(cell);
    });
}

function makeGrid(r=rows, c=columns){
    for(let i=0; i<r*c; i++){
        let cell = document.createElement('div');
        cell.classList.add('cell');
        cell.style.width = `${100/r}%`;
        cell.id = `${Math.floor(i/16)}-${i%16}`;
        rootContainer.appendChild(cell);

        createListnerEventForEachCell(cell);
    }
}

function removeGrid(){
    rootContainer.textContent = '';
}

function mouseStateControl(){
    document.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });

    document.addEventListener('mousedown', (e) => {
        mouseDowned = true;
        mouseBtn = e.button;
    });

    document.addEventListener('mouseup', (e) => {
        mouseDowned = false;
        mouseBtn = -1;
    });
}

// -------------------------------------------------------------------
// Main stuff

makeGrid();
mouseStateControl();

btn.addEventListener('click', (e) => {
    let n = prompt("What should be then new dimensions?");
    removeGrid();
    makeGrid(n, n);
});