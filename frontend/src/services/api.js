import axios from 'axios';

const API_URL = 'http://localhost:8000/api/';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const studentApi = {
    // Get all students
    getAllStudents: () => api.get('/students/'),
    
    // Create a new student
    createStudent: (studentData) => api.post('/students/', studentData),
    
    // Update a student
    updateStudent: (id, studentData) => api.put(`/students/${id}/`, studentData),
    
    // Delete a student
    deleteStudent: (id) => api.delete(`/students/${id}/`),
    
    // Delete all students
    deleteAllStudents: () => api.delete('/students/delete-all/'),
};

export default api;