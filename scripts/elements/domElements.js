let draggableWrapper = document.querySelector(".draggable__wrapper");
let draggables = document.querySelectorAll(".draggable");
let gridBoard = document.querySelector(".test_grid");
let gridChildren = Array.from(gridBoard.children);
let notification = document.querySelector(".notification");

export {
    draggableWrapper,
    draggables,
    gridBoard,
    gridChildren,
    notification
};