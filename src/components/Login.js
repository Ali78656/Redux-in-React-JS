import React from "react";
import { useDispatch } from "react-redux";
import { login } from "../store/Loginslice";
import { useNavigate } from "react-router";
const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() => {
          dispatch(login());
          alert("Loggedin successfully");
        }}
      >
        Login
      </button>

      <button
        onClick={() => {
          navigate("/count");
        }}
      ></button>
    </div>
  );
};

export default Login;
