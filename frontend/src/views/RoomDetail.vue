<template>
    <div class="room-detail" v-if="room">
        <h1>{{ room.name }}</h1>
        <p>{{ room.description }}</p>
        <p><strong>Harga:</strong> ${{ room.price }}</p>
        <p><strong>Fasilitas:</strong> {{ room.amenities.join(", ") }}</p>
        <button @click="bookRoom">Book Room</button>
    </div>
    <div v-else>
        <p>Loading room details...</p>
    </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";

export default {
    name: "RoomDetail",
    setup() {
        const room = ref(null); // Menyimpan data kamar
        const loading = ref(true);
        const route = useRoute(); // Ambil parameter ID dari URL

        // Fungsi untuk mengambil detail kamar berdasarkan ID
        const fetchRoomDetails = async () => {
            const roomId = route.params.id; // Mengambil ID dari URL
            try {
                const response = await fetch(
                    `http://localhost:5000/api/rooms/${roomId}`
                ); // Ganti dengan URL API kamu
                const data = await response.json();
                room.value = data; // Simpan data kamar ke dalam state
            } catch (error) {
                console.error("Error fetching room details:", error);
            } finally {
                loading.value = false;
            }
        };

        onMounted(fetchRoomDetails); // Ambil data saat komponen di-mount

        // Fungsi untuk melakukan booking
        const bookRoom = () => {
            console.log(`Room booked: ${room.value.name}`);
            // Implementasikan logika booking di sini
        };

        return {
            room,
            loading,
            bookRoom,
        };
    },
};
</script>

<style scoped>
.room-detail h1 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.room-detail p {
    font-size: 1.1rem;
    margin: 0.5rem 0;
}

.room-detail button {
    background-color: #007bff;
    color: white;
    padding: 10px 20px;
    border: none;
    cursor: pointer;
}

.room-detail button:hover {
    background-color: #0056b3;
}
</style>
