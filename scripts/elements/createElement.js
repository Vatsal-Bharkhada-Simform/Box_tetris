import elements from "../models/elementBlueprint.js";

function createElement(index){
    let elem = elements[index];
    let wrapper = document.createElement("div");
    wrapper.classList.add("draggable");

    for(let i = 0 ; i < elem.cells.length ; i++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.classList.add(elem.cells[i] === 1 ? "active" : "not-active");
        wrapper.appendChild(cell);
    }

    wrapper.dataset.index = index;
    wrapper.dataset.row = elem.row;
    wrapper.dataset.column = elem.column;
    wrapper.style.gridTemplateRows = `repeat(${elem.row}, 50px)`;
    wrapper.style.gridTemplateColumns = `repeat(${elem.column}, 50px)`;

    return wrapper;
}

export default createElement;