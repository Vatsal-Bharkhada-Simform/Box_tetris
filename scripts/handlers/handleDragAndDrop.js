import { gridBoard, gridChildren, notification } from "../elements/domElements.js";
import elements from "../models/elementBlueprint.js";
import fillNewBlocks from "../modules/fillNewBlocks.js";
import updateDensity from "./handleGridState.js";
import { dragAndDropStates } from "../models/gameStates.js";


function handleDragAndDrop(draggable, e) {
    dragAndDropStates.selectedBlock = draggable;

    dragAndDropStates.selectedBlock.style.position = "fixed";
    dragAndDropStates.selectedBlock.style.zIndex = "1000";
    dragAndDropStates.selectedBlock.style.opacity = ".6";
    dragAndDropStates.selectedBlock.style.padding = '15px';

    updateBlockCoordinates(e.pageX, e.pageY);

    let cursorCell = getCellBelowCursor(dragAndDropStates.selectedBlock, e);
    let element = elements[dragAndDropStates.selectedBlock.dataset.index];

    function updateBlockCoordinates(pageX, pageY) {
        dragAndDropStates.selectedBlock.style.left = pageX - dragAndDropStates.selectedBlock.offsetWidth/2 + 'px';
        dragAndDropStates.selectedBlock.style.top = pageY - dragAndDropStates.selectedBlock.offsetHeight/2 + 'px';
    }
    
    function moveBlock(e) {
        updateBlockCoordinates(e.pageX, e.pageY);

        dragAndDropStates.selectedBlock.style.pointerEvents = "none";
        let belowElement = document.elementFromPoint(e.clientX, e.clientY);
        dragAndDropStates.selectedBlock.style.pointerEvents = "auto";

        dragAndDropStates.isPartOfGrid = (belowElement?.parentElement === gridBoard);

        if (dragAndDropStates.isPartOfGrid) {
            let startRow = +belowElement.dataset.row - cursorCell[0];
            let startCol = +belowElement.dataset.col - cursorCell[1];
            showPreview(startRow, startCol, element);
        } else if (dragAndDropStates.lastPreviewIndexes.length) {
            clearHighlightedCells();
        }
    }

    document.addEventListener("pointermove", moveBlock);

    dragAndDropStates.selectedBlock.addEventListener("pointerup", (e) => {
        console.log("Part of grid: ", dragAndDropStates.isPartOfGrid);
        
        if (dragAndDropStates.isPartOfGrid && !dragAndDropStates.containsBlock && !dragAndDropStates.abortPreview) {
            dragAndDropStates.blockInsertionCount++;
            console.log("++++++++++++++++++++");
            console.log("COUNT: ", dragAndDropStates.blockInsertionCount);
            console.log("++++++++++++++++++++");
            insertBlock();
            draggable.remove();
            updateDensity(dragAndDropStates.lastPreviewIndexes);
            resetParameters();
        } else {
            clearHighlightedCells();
            dragAndDropStates.selectedBlock.style.position = "static";
            dragAndDropStates.selectedBlock.style.top = "";
            dragAndDropStates.selectedBlock.style.left = "";
            dragAndDropStates.selectedBlock.style.padding = "0px";
            dragAndDropStates.selectedBlock.style.zIndex = 0;
            dragAndDropStates.selectedBlock.style.opacity = "1";
            resetParameters();
        }

        fillNewBlocks();

        document.removeEventListener("pointermove", moveBlock);
    });
}

function getCellBelowCursor(draggable, e) {
    let col = Math.floor((e.clientX - draggable.offsetLeft) / 50);
    let row = Math.floor((e.clientY - draggable.offsetTop) / 50);
    return [row + 1, col + 1];
}

function showPreview(row, col, element) {
    let key = "" + row + col + element.id;
    
    if (dragAndDropStates.lastPreviewKey !== key) {
        console.warn("EXECUTED PREVIEW FUNCTION!!!");
        dragAndDropStates.abortPreview = false;
        dragAndDropStates.containsBlock = false;
        let childIndex = (row * 8) + col;

        if(!gridChildren[childIndex]) return;
        
        let indexes = [];
        let currIndex = 0;
        let currRow = +gridChildren[childIndex].dataset.row;
        console.log(currRow);
        
        if (dragAndDropStates.lastPreviewIndexes.length) {
            for (let index of dragAndDropStates.lastPreviewIndexes) {
                gridChildren[index].style.backgroundColor = "white";
            }
        }

        outer: for (let i = 0; i < element.row; i++) {
            for (let j = 0; j < element.column; j++) {
                if (element.cells[(element.column * i) + j] === 1) {
                    currIndex = (childIndex + (j + (8 * i)));
                    if(currIndex >= gridChildren.length){
                        dragAndDropStates.abortPreview = true;
                        break outer;
                    } 
                    if(+gridChildren[currIndex].dataset.row !== currRow) {
                        dragAndDropStates.abortPreview = true;
                        break outer;
                    }
                    else if (gridChildren[currIndex].dataset.isFilled !== "0") {
                        dragAndDropStates.containsBlock = true;
                        break outer;
                    }
                    gridChildren[currIndex].style.backgroundColor = "lightBlue";
                    indexes.push(currIndex);
                }
            }
            currRow+=1;
        }
        
        if(dragAndDropStates.containsBlock || dragAndDropStates.abortPreview){
            for (let index of indexes) {
                gridChildren[index].style.backgroundColor = "white";
            }
        }

        dragAndDropStates.lastPreviewIndexes = [...indexes];
        dragAndDropStates.lastPreviewKey = key;
    }
}

function insertBlock() {
    if (dragAndDropStates.lastPreviewIndexes.length) {
        for (let index of dragAndDropStates.lastPreviewIndexes) {
            gridChildren[index].style.backgroundColor = "green";
            gridChildren[index].dataset.isFilled = 1;
        }
    }
}

function clearHighlightedCells() {
    if (dragAndDropStates.lastPreviewIndexes.length) {
        for (let index of dragAndDropStates.lastPreviewIndexes) {
            gridChildren[index].style.backgroundColor = "white";
        }
    }
}

function resetParameters(){
    console.warn("RESET");
    dragAndDropStates.lastPreviewKey = "";
    dragAndDropStates.lastPreviewIndexes = [];
    dragAndDropStates.containsBlock = false;
    dragAndDropStates.abortPreview = false;
    dragAndDropStates.isPartOfGrid = false;
}

export default handleDragAndDrop;