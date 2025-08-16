
//1) Define the required variables used to track the state of the game.

//2) Store cached element references.
    // Storing the square elements
    // storing the display element

//3) Upon loading, the game state should be initialized, and a function should be called to render this game state.
    // create initialize function that when called creates a blank slate for the game
    
//4) The state of the game should be rendered to the user.
    // every time something happens the new state of the game should appear to the user

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function. / need to go over event handlers

//7) Create Reset functionality.

/*-------------------------------- Constants --------------------------------*/

/*---------------------------- Variables (state) ----------------------------*/

let board 
let turn 
let winner
let tie

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll(".sqr")
    console.log(squareEls) // just checking I grabbed correct elements

const messageEl = document.getElementById("message") // dont need # because using getElementById
    console.log(messageEl) // just checking I grabbed correct element

const resetBtnEl = document.querySelector(".resetbutton")
    console.log(resetBtnEl)

/*-------------------------------- Functions --------------------------------*/

const handleClick = (event) => {
   // console.dir(event.target.id)
    const squareIndex = event.target.id
    if (board[squareIndex] === "X" || board[squareIndex] === "O") { // breaks out because the square would have been played
        return // the return just means to return output and return the loop
    } 
    if (winner === true || tie === true ) {
        return
    }
    placePiece(squareIndex)
    checkingForWinner()
    checkForTie()
    switchPlayerTurn()
    render()
}

const placePiece = (index) => {
    board[index] = turn
    // console.log(board)
}
/*
const winningCombos = [ // this is a nested array
    [0,1,2], //top row
    [3,4,5], // middle row
    [6,7,8], // bottom row
    [0,3,6], // left column
    [1,4,7], // center column
    [2,5,8], // right column
    [0,4,8], // diagonal one
    [2,4,6] // diagonal two
]
*/
const checkingForWinner = () => {
    if (board[0] !== "" && board[0] === board[1] && board[0] === board[2]) {
       return winner = true
    }
    if (board[3] !== "" && board[3] === board[4] && board[3] === board[5]) {
        return winner = true
    }
    if (board[6] !== "" && board[6] === board[7] && board[6] === board[8]) {
       return winner = true
    }
    if (board[0] !== "" && board[0] === board[3] && board[0] === board[6]) {
        return winner = true
    }
    if (board[1] !== "" && board[1] === board[4] && board[1] === board[7]) {
       return winner = true
    }
    if (board[2] !== "" && board[2] === board[5] && board[2] === board[8]) {
        return winner = true
    }
    if (board[0] !== "" && board[0] === board[4] && board[0] === board[8]) {
       return winner = true
    }
    if (board[2] !== "" && board[2] === board[4] && board[2] === board[6]) {
        return winner = true
    }
} 

const checkForTie = () => {
    if (winner === true) {
        return
    }
    else if (winner === false && !board.includes("")){ // The ! is saying that if board DOES NOT include empty string (includes method)
        tie = true
    } else {
        tie = false
    }
}

const switchPlayerTurn = () => {
    let nextTurn = {X: "O", O: "X"}
    if (winner === true || tie === true) {
    return
} 
    else {
        turn = nextTurn[turn]
    }
}

const updateBoard = () => { 
    board.forEach((boardSquare, index) => {
        squareEls[index].textContent = boardSquare
        
        if (boardSquare === "X") {
            squareEls[index].style.color = "green"
            squareEls[index].style.backgroundColor = "orange"
        }
        else if (boardSquare === "O") {
            squareEls[index].style.color = "orange"
            squareEls[index].style.backgroundColor = "green"
        } 
        else {
            squareEls[index].style.color = ""
            squareEls[index].style.backgroundColor = ""
        }
        })
}

const updateMessage = () => {
    if (winner === false && tie === false) {
        messageEl.textContent = `It is ${turn}'s turn`
    } else if (winner === false && tie === true) {
        messageEl.textContent = "It's a tie!"
    } else {
        messageEl.textContent = `Congrats ${turn}, you won!`
    }
}

const render = () => {
    updateBoard ()
    updateMessage ()
}
    
const init = () => { //initializing the game
    board = ["","","", // indexes 0,1,2 - first three rows of grid
             "","","", // indexes 3,4,5 - middle three rows
             "","",""] // indexes 6,7,8 - bottom three rows
    turn = "X"
    winner = false // Once winner is set to true, we can determine which player won by whose turn it was when the winning move was played.
    tie = false
    render()
}

init() // calling the initialization function


/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach((boardSquare) => {
    boardSquare.addEventListener("click",handleClick)
})

resetBtnEl.addEventListener("click",init)



