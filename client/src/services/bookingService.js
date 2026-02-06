import axiosClient from "../api/axiosClient";

const bookService = {
    create: (data) => {
        return axiosClient.post('/bookings', data);
    },
    getMyBookings: () => {
        return axiosClient.get('/bookings/my-bookings');
    },
    getAll: () => {
        return axiosClient.get('/bookings/all');
    },
    delete: (id) => {
        return axiosClient.delete(`/bookings/${id}`);
    },
    getBusySlots: (resourceId, date) => {
        return axiosClient.get('/bookings/busy-slots', {
            params: { resourceId, date}
        })
    }
}

export default bookService;