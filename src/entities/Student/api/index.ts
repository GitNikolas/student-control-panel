import {createAsyncThunk} from "@reduxjs/toolkit";
import type { Student } from "../model/student.types.ts";

export const fetchStudents: Promise<Student[]> = createAsyncThunk(
    'students/fetchStudents',
    async() => {
        const res = await fetch(`${import.meta.env.VITE_API_HOST}/students`);
        console.log('RES ', res);
        return await res.json();
});

export const fetchStudentById: Promise<Student> = createAsyncThunk(
    'students/fetchStudentById',
    async(id: string) => {
        const res = await fetch(`${import.meta.env.VITE_API_HOST}/students/${id}`);
        return await res.json();
    });