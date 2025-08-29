import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../store/Counterslice";
const Counter = () => {
  const count = useSelector((state) => state.Counter.value);
  const isLoged = useSelector((state) => state.login.isLogedIn);
  const dispatch = useDispatch();
  const plus = () => {
    dispatch(increment());
  };
  const minus = () => {
    dispatch(decrement());
  };
  if (!isLoged) {
    return (
      <div>
        <h1>you are not loged in</h1>
        <a href="/login ">Login</a>
      </div>
    );
  }
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "40px",
        gap: "30px",
      }}
    >
      <button onClick={minus}>-</button>
      <p>{count}</p>
      <button onClick={plus}>+</button>
    </div>
  );
};

export default Counter;
