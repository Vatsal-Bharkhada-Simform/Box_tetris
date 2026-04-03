import { gridBoard } from "../elements/domElements.js";

function indexGridCells(){
    let children = Array.from(gridBoard.children);
    let boardStyles = getComputedStyle(gridBoard);
    let col = boardStyles.gridTemplateColumns.split(" ").length;
    children.forEach((child, index) => {
        child.dataset.index = index;
        child.dataset.isFilled = 0;
        child.dataset.row = Math.floor(((index)/col) + 1);
        child.dataset.col = Math.floor(((index)%(col)) + 1);
    })
}

export default indexGridCells;