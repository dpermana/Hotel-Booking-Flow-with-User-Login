<template>
    <div>
        <h1>Your Dashboard</h1>
        <div v-if="bookings.length === 0">
            <p>No bookings found.</p>
        </div>
        <div
            v-for="booking in bookings"
            :key="booking._id"
            class="booking-card">
            <p>Room: {{ booking.room.name }}</p>
            <p>Date: {{ booking.date }}</p>
            <button @click="cancelBooking(booking._id)">Cancel Booking</button>
        </div>
    </div>
</template>

<script>
import api from "../axios";

export default {
    data() {
        return {
            bookings: [],
        };
    },
    methods: {
        async fetchBookings() {
            try {
                const token = localStorage.getItem("token");
                const response = await api.get("/bookings", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                this.bookings = response.data;
            } catch (error) {
                console.error("Error fetching bookings:", error);
            }
        },
        async cancelBooking(bookingId) {
            try {
                const token = localStorage.getItem("token");
                await api.delete(`/bookings/${bookingId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                this.fetchBookings(); // Refresh bookings list after cancellation
            } catch (error) {
                console.error("Error canceling booking:", error);
            }
        },
    },
    mounted() {
        this.fetchBookings();
    },
};
</script>

<style scoped>
.booking-card {
    border: 1px solid #ccc;
    padding: 10px;
    margin: 10px 0;
}
button {
    background-color: #dc3545;
    color: white;
    padding: 5px 10px;
    border: none;
    cursor: pointer;
}
button:hover {
    background-color: #c82333;
}
</style>
