import { createSlice } from '@reduxjs/toolkit';
import { fetchStudents, fetchStudentById } from "../api";
import type { Student } from "./student.types.ts";

interface InitialState {
    //  TODO возможно стоит переделать на currentStudent: Student | null
    currentStudent: Student;
    students: Student[];
    isLoading: boolean;
    isError: boolean;
}

const initialState: InitialState = {
    // TODO Проверить почему не ругается TS
    currentStudent: null,
    students: [],
    isLoading: false,
    isError: false,
}

export const studentSlice = createSlice({
    name: 'student',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchStudents.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchStudents.fulfilled, (state, action) => {
                state.isLoading = false;
                // TODO Проверить почему не ругается TS

                const data: Student[] = action.payload;
                state.students.push(...data);
            })
            .addCase(fetchStudents.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                console.log('ОШИБКА! ', action.payload);
            })
            .addCase(fetchStudentById.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchStudentById.fulfilled, (state, action) => {
                state.isLoading = false;
                // TODO Написать логику
                state.currentStudent = action.payload;
            })
            .addCase(fetchStudentById.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                console.log('ОШИБКА! ', action.payload);
            })
    }
})