import { configureStore } from "@reduxjs/toolkit";
import counterReducers from './Counterslice';
import loginReducers from "./Loginslice";
const store = configureStore({
    reducer:{
        Counter:counterReducers,
        login:loginReducers,
    },
});



export default store;