import { gridChildren, notification } from "../elements/domElements.js";
import { scoreStates } from "../models/gameStates.js";

function updateDensity(indexes){
    scoreStates.comboCounter++;
    console.log(indexes);
    let row = 0;
    let column = 0;

    for(let index of indexes){
        row = gridChildren[index].dataset.row;
        column = gridChildren[index].dataset.col;

        scoreStates.rowDensity[row-1] += 1;
        scoreStates.columnDensity[column-1] += 1;

        if(scoreStates.rowDensity[row-1] === 8){
            scoreStates.rowClearenceStack.push(row-1);
            scoreStates.rowDensity[row-1] = 0;
        }

        if(scoreStates.columnDensity[column-1] === 8){
            scoreStates.columnClearenceStack.push(column-1);
            scoreStates.columnDensity[column-1] = 0;
        }
    }

    console.log(scoreStates.rowDensity, scoreStates.columnDensity);

    handleClearence();

    scoreStates.currentScore += indexes.length * scoreStates.multiplier;
    notification.innerText = scoreStates.currentScore;
}

function handleClearence(){
    if(scoreStates.rowClearenceStack.length === 0 && scoreStates.columnClearenceStack.length === 0) return;
    
    if(scoreStates.comboCounter <= 5) {
        scoreStates.multiplier++;
    } else {
        scoreStates.comboCounter = 0;
        scoreStates.multiplier = 1;
    }

    scoreStates.currentScore += (scoreStates.rowClearenceStack.length * 8 + scoreStates.columnClearenceStack.length * 8) * scoreStates.multiplier;

    for(let row of scoreStates.rowClearenceStack){
        for(let i = (row*8) ; i < ((row*8)+8) ; i++){
            console.log("clearing cell : " , i);
            gridChildren[i].classList.remove("filled");
            gridChildren[i].dataset.isFilled = "0";
        }

        for(let i = 0 ; i < scoreStates.columnDensity.length ; i++){
            scoreStates.columnDensity[i]--;
        }
    }

    for(let column of scoreStates.columnClearenceStack){

        for(let i = column ; i < gridChildren.length ; i+=8){
            console.log("clearing cell : " , i);
            gridChildren[i].classList.remove("filled");
            gridChildren[i].dataset.isFilled = "0";
        }

        for(let i = 0 ; i < scoreStates.rowDensity.length ; i++){
            scoreStates.rowDensity[i]--;
        }
    }

    if(navigator.vibrate){
        navigator.vibrate([100, 50, 100, 50, 100]);
    }

    scoreStates.rowClearenceStack.length = 0;
    scoreStates.columnClearenceStack.length = 0;

    return;
}


export default updateDensity;