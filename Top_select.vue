<script setup>
     
    
</script>

<template>
     
    <div class="navbar-wrapper">
        <div class="top-line"></div>
        <nav class="nav-menu">
            
            <RouterLink to="/">HOME</RouterLink>
            <RouterLink to="/About">ABOUT</RouterLink>
            <RouterLink to="/Categories/AllCats?page=1">ONLINE SHOP</RouterLink>

            <a href="#">RETAILER</a>
        </nav>
        <div class="bottom-line"></div>
    </div>
</template>

<style scoped>  
   
    .navbar-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 20px;
    }

    .top-line,
    .bottom-line {
        width: 90%;
        height: 2px;
        background-color: black;
        margin: 10px 0;
    }

    .nav-menu {
        display: flex;
        gap: 40px;
        font-weight: bold;
        font-family: 'Arial', sans-serif;
        letter-spacing: 1px;
    }
    .nav-menu a {
        text-decoration: none;
        color: black;
        transition: color 0.2s;
    }
    .nav-menu a:hover {
        color: #888;
    }
    
</style>