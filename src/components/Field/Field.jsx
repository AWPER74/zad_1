import React from "react";
import FieldLayout from "./FieldLayout.jsx";
import { useSelector, useDispatch } from "react-redux";
import { makeMove } from "../../store/actions";

const Field = () => {
  const field = useSelector((state) => state.field);
  const isGameEnded = useSelector((state) => state.isGameEnded);
  const isDraw = useSelector((state) => state.isDraw);
  const dispatch = useDispatch();

  const handleCellClick = (index) => {
    if (field[index] === "" && !isGameEnded && !isDraw) {
      dispatch(makeMove(index));
    }
  };

  return <FieldLayout field={field} onCellClick={handleCellClick} />;
};

export default Field;
