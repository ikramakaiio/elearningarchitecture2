import axios from 'axios';

// Base URLs for microservices
const USER_SERVICE_URL = 'http://localhost:8086/api';
const COURS_SERVICE_URL = 'http://localhost:8088/api';
const INSCRIPTION_SERVICE_URL = 'http://localhost:8087/api';

// Create axios instances for each service
const userAxios = axios.create({
    baseURL: USER_SERVICE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const coursAxios = axios.create({
    baseURL: COURS_SERVICE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

const inscriptionAxios = axios.create({
    baseURL: INSCRIPTION_SERVICE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Student API
export const studentApi = {
    // Authentication
    login: (email) => userAxios.post('/etudiants/login', { email }),
    signup: (data) => userAxios.post('/etudiants', data),

    // Student operations
    getById: (id) => userAxios.get(`/etudiants/${id}`),
    getByEmail: (email) => userAxios.get(`/etudiants/email/${email}`),
    getAll: () => userAxios.get('/etudiants'),
    update: (id, data) => userAxios.put(`/etudiants/${id}`, data),
    delete: (id) => userAxios.delete(`/etudiants/${id}`),

    // Certificate
    downloadCertificate: (studentId, coursId) =>
        userAxios.get(`/etudiants/${studentId}/certificate/${coursId}`, {
            responseType: 'blob',
        }),
};

// Teacher API
export const teacherApi = {
    // Authentication
    login: (email) => userAxios.post('/professeurs/login', { email }),
    signup: (data) => userAxios.post('/professeurs', data),

    // Teacher operations
    getById: (id) => userAxios.get(`/professeurs/${id}`),
    getByEmail: (email) => userAxios.get(`/professeurs/email/${email}`),
    getAll: () => userAxios.get('/professeurs'),
    update: (id, data) => userAxios.put(`/professeurs/${id}`, data),
    delete: (id) => userAxios.delete(`/professeurs/${id}`),
};

// Course API
export const courseApi = {
    create: (data) => coursAxios.post('/cours', data),
    getAll: () => coursAxios.get('/cours'),
    getById: (id) => coursAxios.get(`/cours/${id}`),
    getByProfesseur: (professeurId) => coursAxios.get(`/cours/professeur/${professeurId}`),
    update: (id, data) => coursAxios.put(`/cours/${id}`, data),
    delete: (id) => coursAxios.delete(`/cours/${id}`),
};

// Inscription API
export const inscriptionApi = {
    enroll: (data) => inscriptionAxios.post('/inscriptions', data),
    getAll: () => inscriptionAxios.get('/inscriptions'),
    getById: (id) => inscriptionAxios.get(`/inscriptions/${id}`),
    getByStudent: (etudiantId) => inscriptionAxios.get(`/inscriptions/etudiant/${etudiantId}`),
    getByCourse: (coursId) => inscriptionAxios.get(`/inscriptions/cours/${coursId}`),
    updateProgression: (id, progression) =>
        inscriptionAxios.put(`/inscriptions/${id}/progression?progression=${progression}`),
    updateNote: (id, note) =>
        inscriptionAxios.put(`/inscriptions/${id}/note?note=${note}`),
    cancel: (id) => inscriptionAxios.delete(`/inscriptions/${id}`),
    getEnrollmentCount: (coursId) => inscriptionAxios.get(`/inscriptions/cours/${coursId}/count`),
};

export default {
    studentApi,
    teacherApi,
    courseApi,
    inscriptionApi,
};
