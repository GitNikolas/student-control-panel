import { useEffect, useState } from 'react';
import { StudentsList } from "../../Features/StudentsList/ui";
import type { Student } from "../../entities/Student/model/student.types.ts";
import { StudentFilter } from '../../Features/StudentsFilter/ui';
import { useStudentFilter } from '../../Features/StudentsFilter/model/useStudentFilter.ts';
import { Alert, message } from 'antd';
import {CreateStudentModal, useCreateStudent} from "../../Features/CreateStudentModal";
import { useSelector, useDispatch } from 'react-redux';
import { incremented, decremented } from "../../app/store/slices/counter.ts";
import { fetchStudents } from "../../entities/Student/api";

export const Main = () => {
    const { students, isLoading, isError } = useSelector(state => state.student);

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const { filteredStudents, updateFilters, resetFilters } = useStudentFilter(students);
    const { createStudent, isLoading: isCreating, error: createError } = useCreateStudent();

    // TODO Тестировал. Удалить
    const count = useSelector(state => state.counter.value);

    const dispatch = useDispatch();

    useEffect(() => {
        // TODO Strict mode дублирует данные. Разберись
        dispatch(fetchStudents());
    }, [dispatch]);

    const handleCreateStudent = async (values: Student) => {
        try {
            const newStudent: Student = await createStudent(values);
            message.success('Студент успешно создан!');

            setStudents(prev => [...prev, newStudent]); // Оптимистичное обновление

            setIsCreateModalOpen(false);
        } catch (error) {
            message.error(createError || 'Не удалось создать студента');
            throw error;
        }
    };

    if (isError) {
        return <Alert title="Ошибка" description="Не удалось загрузить студентов" type="error" showIcon />;
    }
    return (
        <div style={{ padding: '24px' }}>
            <button onClick={() => dispatch(incremented())}>Increment</button>
            <p>{count}</p>
            <button onClick={() => dispatch(decremented())}>Decrement</button>

            <StudentFilter
                onFilterChange={updateFilters}
                onCreateStudent={() => setIsCreateModalOpen(true)}
                onReset={resetFilters}
                totalCount={filteredStudents.length}
                loading={isLoading}
            />

            <StudentsList
                students={filteredStudents}
                isLoading={isLoading}
                onRefresh={fetchStudents}
            />

            <CreateStudentModal
                open={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onSubmit={handleCreateStudent}
                loading={isCreating}
            />
        </div>
    );
}
