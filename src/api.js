import axios from "axios";

const API_URL = "http://localhost:8081/api/students";

// 🔹 GET all students
export const getAllStudents = () => axios.get(`${API_URL}`);

// 🔹 POST - Add new student
export const addStudent = (data) => axios.post(`${API_URL}`, data);

// 🔹 PUT - Update student by ID
export const updateStudent = (id, data) => axios.put(`${API_URL}/${id}`, data);

// 🔹 DELETE - Remove student by ID
export const deleteStudent = (id) => axios.delete(`${API_URL}/${id}`);

