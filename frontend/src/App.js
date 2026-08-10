import React, { useState, useEffect } from 'react';
import { studentApi } from './services/api';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await studentApi.getAllStudents();
      setStudents(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch students');
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateStudent = async (studentData) => {
    try {
      const response = await studentApi.createStudent(studentData);
      setStudents([response.data, ...students]);
      setError('');
    } catch (err) {
      setError('Failed to create student');
      console.error('Error creating student:', err);
    }
  };

  const handleUpdateStudent = async (id, studentData) => {
    try {
      const response = await studentApi.updateStudent(id, studentData);
      setStudents(students.map(student => 
        student.id === id ? response.data : student
      ));
      setEditingStudent(null);
      setError('');
    } catch (err) {
      setError('Failed to update student');
      console.error('Error updating student:', err);
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    
    try {
      await studentApi.deleteStudent(id);
      setStudents(students.filter(student => student.id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete student');
      console.error('Error deleting student:', err);
    }
  };

  const handleDeleteAllStudents = async () => {
    if (!window.confirm('Are you sure you want to delete ALL students?')) return;
    
    try {
      await studentApi.deleteAllStudents();
      setStudents([]);
      setError('');
    } catch (err) {
      setError('Failed to delete all students');
      console.error('Error deleting all students:', err);
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Student Registration System
        </h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <StudentForm
              onSubmit={editingStudent ? 
                (data) => handleUpdateStudent(editingStudent.id, data) : 
                handleCreateStudent
              }
              initialData={editingStudent}
              onCancel={handleCancelEdit}
              isEditing={!!editingStudent}
            />
          </div>

          <div className="lg:col-span-2">
            <StudentList
              students={students}
              onEdit={handleEditStudent}
              onDelete={handleDeleteStudent}
              onDeleteAll={handleDeleteAllStudents}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;