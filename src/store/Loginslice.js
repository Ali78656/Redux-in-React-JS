import { createSlice } from "@reduxjs/toolkit";

const loginslice = createSlice({
  name: "login",
  initialState: {
    isLogedIn:false,
    usename:'',
    age:''
  },
  reducers: {
    login(state)
    {
        state.isLogedIn=true;
        state.usename='Ali';
    }
    },
    logout(state){
        state.isLogedIn=false;
        state.usename='';
    }
  },
);

export const { login, logout } = loginslice.actions;

export default loginslice.reducer;
