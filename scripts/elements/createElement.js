import elements from "../models/elementBlueprint.js";
import { gridChildren } from "./domElements.js";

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
    wrapper.style.gridTemplateRows = `repeat(${elem.row}, ${gridChildren[0].offsetWidth}px)`;
    wrapper.style.gridTemplateColumns = `repeat(${elem.column}, ${gridChildren[0].offsetHeight}px)`;

    return wrapper;
}

export default createElement;