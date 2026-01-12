// Global variables
const DEFAULT_COLOR = '#333333';
const DEFAULT_MODE = 'color';
const DEFAULT_SIZE = 16;

let currentColor = DEFAULT_COLOR;
let currentMode = DEFAULT_MODE;
let currentSize = DEFAULT_SIZE;
let isMouseDown = false;


// DOM elements
const colorPicker = document.getElementById('colorPicker');
const colorBtn = document.getElementById('colorBtn');
const eraserBtn = document.getElementById('eraserBtn');
const clearBtn = document.getElementById('clearBtn');
const gridSizeDisplay = document.getElementById('gridSizeDisplay');
const sizeRange = document.getElementById('sizeRange');
const grid = document.getElementById('grid');


// Event listeners
colorPicker.addEventListener('input', (event) => setCurrentColor(event.target.value))
colorBtn.addEventListener('click', () => setCurrentMode('color'))
eraserBtn.addEventListener('click', () => setCurrentMode('eraser'))
clearBtn.addEventListener('click', () => reloadGrid())
sizeRange.addEventListener('input', (event) => updateGridSizeDisplay(event.target.value))
sizeRange.addEventListener('change', (event) => updateGridSize(event.target.value))
document.addEventListener('mousedown', () => isMouseDown = true)
document.addEventListener('mouseup', () => isMouseDown = false)
document.addEventListener('DOMContentLoaded', () => {
  setupGrid(DEFAULT_SIZE);
  activateButton(DEFAULT_MODE);
});


// Logic
function setCurrentColor(newColor) {
    currentColor = newColor;
}

function setCurrentMode(newMode) {
    activateButton(newMode);
    currentMode = newMode;
}

function setCurrentSize(newSize) {
    currentSize = newSize;
}

function updateGridSize(value) {
    setCurrentSize(value);
    updateGridSizeDisplay(value);
    reloadGrid();
}

function updateGridSizeDisplay(value) {
  gridSizeDisplay.innerHTML = `${value} x ${value}`
}

function reloadGrid() {
  clearGrid()
  setupGrid(currentSize)
}

function clearGrid() {
    grid.innerHTML = '';
}

function setupGrid(value) {
    grid.style.gridTemplateColumns = `repeat(${value}, 1fr)`
    grid.style.gridTemplateRows = `repeat(${value}, 1fr)`

    for (let i = 0; i < value * value; i++) {
    const gridElement = document.createElement('div')
    gridElement.classList.add('grid-element')
    gridElement.addEventListener('mouseover', changeColor)
    gridElement.addEventListener('mousedown', changeColor)
    grid.appendChild(gridElement)
    }
}

function changeColor(event) {
    if (event.type === 'mouseover' && !isMouseDown) return;
    
    if (currentMode === 'color') {
    event.target.style.backgroundColor = currentColor;
  } else if (currentMode === 'eraser') {
    event.target.style.backgroundColor = '#fefefe'
  }
}

function activateButton(newMode) {
    if (currentMode === 'color') {
    colorBtn.classList.remove('active')
  } else if (currentMode === 'eraser') {
    eraserBtn.classList.remove('active')
  }


    if (newMode === 'color') {
    colorBtn.classList.add('active')
  } else if (newMode === 'eraser') {
    eraserBtn.classList.add('active')
  }
}