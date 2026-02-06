import axiosClient from '../api/axiosClient';

const authService = {
    login: (username, password) => {
        return axiosClient.post("/users/login", {username, password});
    },
    register: (username, password) => {
        return axiosClient.post('/users/register', { username, password });
    },

    saveUser: (data) => {
    // data bao gồm: token, role, username...
        localStorage.setItem('user', JSON.stringify(data));
    },

    logout: () => {
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('user'));
    }
}

export default authService;