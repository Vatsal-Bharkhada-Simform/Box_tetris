import { draggables } from "./elements/domElements.js";
import fillNewBlocks from "./modules/fillNewBlocks.js";
import handleDragAndDrop from "./handlers/handleDragAndDrop.js";
import indexGridCells from "./modules/indexGridCells.js";

indexGridCells();
fillNewBlocks();

draggables.forEach(draggable => draggable.addEventListener("dragstart", (e) => {
    e.preventDefault();
}));

draggables.forEach(draggable => draggable.addEventListener("pointerdown", (e) => {
    handleDragAndDrop(draggable, e);
}));
