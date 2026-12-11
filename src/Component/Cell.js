import { useState } from 'react';
import { Box, Button, Typography,Grid, Paper, } from "@mui/material";

const WinningPatterns = [
    [0, 1, 2],[3, 4, 5],[6, 7, 8],[0, 3, 6],[1, 4, 7],[2, 5, 8],[0, 4, 8],[2, 4, 6],
];
function Cell() {
    const[board, setBoard] = useState(Array(9).fill(null));
    const[lastMove, setLastMove] = useState(null);
    const[canUndo,SetCanUndo] = useState(false);
    const[isXTurn, setIsXTurn] = useState(true);
    const[winner, setWinner] = useState(null);
    const [nextFirstPlayer, setNextFirstPlayer] = useState("X");
    
    const checkWinner = (newBoard) => {
        for (let pattern of WinningPatterns){
            const [a,b,c] = pattern;
            if(
                newBoard[a] &&
                newBoard[a] ===newBoard[b] &&
                newBoard[a] ===newBoard[c]
            ) 
            {
                return newBoard[a];
            }
        }return null;
    };

        const handleClick = (index) =>{
        if (board[index]  || winner) return;

        setLastMove(index);
        SetCanUndo(true);

        const newBoard = [...board];
        newBoard[index] = isXTurn ? "X" : "O";
        setBoard(newBoard);
        setIsXTurn(!isXTurn);

        const Win = checkWinner(newBoard);
        if(Win){
            setWinner(Win);
            setNextFirstPlayer(Win);
        }
        else if (!newBoard.includes(null)){
            setWinner("Draw");
        }else{
            setIsXTurn(!isXTurn);
        }
    };

    const resetBtn = ()=>{
        setBoard(Array(9).fill(null))
        setWinner(null)
        setIsXTurn(nextFirstPlayer === "X");
    }
  

  const handleUndo = () => {
  if (!canUndo || lastMove ===null)
  return;

  const newBoard = [...board];
  newBoard[lastMove] = null; 
  setBoard(newBoard);
  setIsXTurn(!isXTurn);

  SetCanUndo(false);
  setLastMove(null);
};


    return (
       <Box textAlign="center" mt={4}>
         
        <Typography variant="h6" mb={3} sx={{fontWeight:"Bold", color: winner
            ?winner === "Draw"
            ?"orange"
            : "red"
            : "green"
          }}
        >
        {winner
          ? winner === "Draw"
            ? "Game Draw 😐"
            : `Winner: ${winner} 🎉`
            : `Turn: ${isXTurn ? "X" : "O"}`}
         </Typography>
        
        <Grid container spacing={3} justifyContent="center" maxWidth={300} mx="auto">
        {board.map((cell, index) => (
          <Grid item xs={4} key={index}>
            <Paper elevation={3}>
              <Button key={index} variant='outlined' fullWidth onClick={() => handleClick(index)}
                sx={{height: 60, fontSize: 32,fontWeight: "bold",}}>
                {cell}
              </Button>
            </Paper>
          </Grid>
          ))}
        </Grid>
        <Button spacing={3} justifyContent="center" variant="contained" color="warning" onClick={resetBtn}
        sx={{mt: 3, mb: 3, mr:2}}>
          Restart Game 
        </Button>
        <Button spacing={3} justifyContent="Center" variant='contained'color='warning' onClick={handleUndo}
        sx={{mt:3, mb:3, mr:2}} disabled={!canUndo}>
        Undo
        </Button>
        </Box>
    )
}

export default Cell
