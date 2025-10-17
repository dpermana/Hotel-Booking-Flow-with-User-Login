<template>
    <div class="home">
        <h1>Daftar Kamar</h1>
        <div v-if="loading">Loading...</div>
        <div v-else>
            <div v-for="room in rooms" :key="room.id" class="room-card">
                <h2>{{ room.name }}</h2>
                <p>{{ room.description }}</p>
                <p><strong>Harga:</strong> ${{ room.price }}</p>
                <router-link :to="`/room/${room.id}`">Lihat Detail</router-link>
            </div>
        </div>
    </div>
</template>

<script>
import { ref, onMounted } from "vue";

export default {
    name: "Home",
    setup() {
        const rooms = ref([]); // Menyimpan data kamar
        const loading = ref(true); // Menyimpan status loading

        // Fungsi untuk mengambil data kamar
        const fetchRooms = async () => {
            try {
                const response = await fetch("http://localhost:5000/api/rooms"); // Ganti dengan URL API kamu
                const data = await response.json();
                rooms.value = data; // Simpan data kamar ke dalam state
            } catch (error) {
                console.error("Error fetching rooms:", error);
            } finally {
                loading.value = false; // Selesai mengambil data
            }
        };

        onMounted(fetchRooms); // Ambil data saat komponen di-mount

        return {
            rooms,
            loading,
        };
    },
};
</script>

<style scoped>
.room-card {
    border: 1px solid #ddd;
    padding: 10px;
    margin: 10px;
}

.room-card h2 {
    font-size: 1.5rem;
}

.room-card p {
    margin: 5px 0;
}

.room-card a {
    text-decoration: none;
    color: #007bff;
}
</style>
