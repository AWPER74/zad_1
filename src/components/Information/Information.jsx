import React from "react";
import InformationLayout from "./InformationLayout";
import { useSelector } from "react-redux";

const Information = () => {
  const currentPlayer = useSelector((state) => state.currentPlayer);
  const isDraw = useSelector((state) => state.isDraw);
  const isGameEnded = useSelector((state) => state.isGameEnded);
  const winner = useSelector((state) => state.winner);

  let status;
  if (isDraw) {
    status = "Ничья";
  } else if (isGameEnded) {
    status = `Победа: ${winner}`;
  } else {
    status = `Ходит: ${currentPlayer}`;
  }

  return <InformationLayout status={status} />;
};

export default Information;
