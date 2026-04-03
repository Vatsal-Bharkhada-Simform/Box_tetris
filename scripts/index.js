import { draggables } from "./elements/domElements.js";
import fillNewBlocks from "./handlers/fillNewBlocks.js";
import handleDragAndDrop from "./handlers/handleDragAndDrop.js";
import indexGridCells from "./modules/indexGridCells.js";

indexGridCells();
fillNewBlocks();

draggables.forEach(draggable => draggable.addEventListener("dragstart", (e) => {
    e.preventDefault();
}));

draggables.forEach(draggable => draggable.addEventListener("mousedown", (e) => {
    handleDragAndDrop(draggable, e);
}));
