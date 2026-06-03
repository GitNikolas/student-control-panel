import { configureStore } from '@reduxjs/toolkit';
import { counterSlice } from "./slices/counter.ts";
import { studentSlice } from "../../entities/Student/model/studentSlice.ts";


export const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        student: studentSlice.reducer,
    }
})