const dragAndDropStates = {
    selectedBlock: null,
    lastPreviewKey: "",
    lastPreviewIndexes: [],
    containsBlock: false,
    abortPreview: false,
    isPartOfGrid: false,
    blockInsertionCount: 0,
};

const scoreStates = {
    rowClearenceStack: [],
    columnClearenceStack: [],
    rowDensity: new Array(8).fill(0),
    columnDensity: new Array(8).fill(0),
    currentScore: 0,
    multiplier: 1,
    comboCounter: 0,
}

export {dragAndDropStates, scoreStates};