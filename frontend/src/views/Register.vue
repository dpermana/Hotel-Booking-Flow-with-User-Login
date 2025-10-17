<template>
    <div>
        <h1>Register</h1>
        <form @submit.prevent="register">
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Password" />
            <button type="submit">Register</button>
        </form>
    </div>
</template>

<script>
import api from "../axios";

export default {
    data() {
        return {
            email: "",
            password: "",
        };
    },
    methods: {
        async register() {
            try {
                const response = await api.post("/users/register", {
                    email: this.email,
                    password: this.password,
                });
                localStorage.setItem("token", response.data.token); // Simpan token setelah register
                this.$router.push("/dashboard"); // Arahkan ke halaman Dashboard setelah register
            } catch (error) {
                console.error("Registration failed:", error);
                alert("Error during registration");
            }
        },
    },
};
</script>
