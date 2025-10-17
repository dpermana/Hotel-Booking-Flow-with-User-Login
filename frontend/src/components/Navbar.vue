<template>
    <nav>
        <ul>
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/login">Login</router-link></li>
            <li><router-link to="/register">Register</router-link></li>
            <li><router-link to="/dashboard">Dashboard</router-link></li>
        </ul>
    </nav>
</template>

<script>
export default {
    name: "Navbar",
};
</script>

<style scoped>
nav {
    background-color: #333;
    padding: 10px;
}
ul {
    display: flex;
    list-style-type: none;
}
li {
    margin-right: 20px;
}
a {
    color: white;
    text-decoration: none;
}
</style>
