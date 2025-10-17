<!-- src/views/Login.vue -->
<template>
    <div>
        <h1>Login</h1>
        <form @submit.prevent="login">
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Password" />
            <button type="submit">Login</button>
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
        async login() {
            // const res = await fetch("https://your-backend-api.com/login", {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" },
            //     body: JSON.stringify({
            //         email: this.email,
            //         password: this.password,
            //     }),
            // });
            // const data = await res.json();
            // if (data.success) {
            //     this.$router.push("/dashboard");
            // } else {
            //     alert("Invalid credentials");
            // }

            try {
                const response = await api.post("/users/login", {
                    email: this.email,
                    password: this.password,
                });
                localStorage.setItem("token", response.data.token); // Simpan token di localStorage
                this.$router.push("/dashboard"); // Arahkan ke halaman Dashboard setelah login
            } catch (error) {
                console.error("Login failed:", error);
                alert("Invalid credentials");
            }
        },
    },
};
</script>
