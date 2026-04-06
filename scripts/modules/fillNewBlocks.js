import createElement from "../elements/createElement.js";
import { draggableWrapper } from "../elements/domElements.js";
import elements from "../models/elementBlueprint.js";
import handleDragAndDrop from "../handlers/handleDragAndDrop.js";

function fillNewBlocks(){
    if(draggableWrapper.childElementCount === 0){
        let index = 0;
        for(let i = 0 ; i < 3 ; i++){
            index = (Math.floor(Math.random() * elements.length));
            let draggable = createElement(index);
            draggable.addEventListener("dragstart", () => { return false });
            draggable.addEventListener("pointerdown", (e) => handleDragAndDrop(draggable, e));

            draggableWrapper.appendChild(draggable);
        }
    } 
    return;
}

export default fillNewBlocks;