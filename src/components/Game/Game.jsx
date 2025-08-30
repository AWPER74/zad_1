import React from "react";
import GameLayout from "./GameLayout";
import { useDispatch } from "react-redux";
import { restartGame } from "../../store/actions";

const Game = () => {
  const dispatch = useDispatch();

  const handleRestart = () => {
    dispatch(restartGame());
  };

  return <GameLayout onRestart={handleRestart} />;
};

export default Game;
