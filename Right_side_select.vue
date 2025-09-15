<script setup>
    import { useRouter } from 'vue-router'
    import { computed, ref } from 'vue'
    import { cartStore } from './cartstore'
    import Cart from './Cart.vue'

    const router = useRouter()

    const showCart = ref(false)
    const cartItems = computed(() => cartStore.items)
    
</script>

<template>
    

    <div class="top-toolbar shadow">

        <button class="btn btn-outline-dark btn-sm" @click="router.push('/Login')">
            <i class="fas fa-user"></i>LOG IN
        </button>

        <button class="btn btn-outline-dark btn-sm" @click="showCart = true">
            <i class="fas fa-shopping-cart"></i> CART ({{ cartItems.length }})
        </button>

        <button class="btn btn-outline-dark btn-sm">
            <i class="fas fa-comment-dots">MESSAGE</i> 
        </button>
 
        <select class="form-select form-select-sm w-auto">
            <option>$ TWD</option>
            <option>$ USD</option>
        </select>

    </div>



    <div v-if="showCart" class="cart-overlay" @click.self="showCart = false">

        <div class="cart-panel" :class="{ open: showCart }">
            <div class="cart-header">
                <strong>Shopping Cart</strong>
                <button class="close-btn" @click="showCart = false">&times;</button>
            </div>

            <div class="cart-body">

                <div v-if="cartItems.length === 0">
                    <div class="empty-cart">Your Shopping Cart is empty.</div>
                </div>

                <div v-else>
                    <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
                        <img :src="item.image" class="item-image" />
                        <div class="item-info">
                            <div class="item-name">{{ item.name }}</div>
                            <div>{{ item.color }}</div>
                            <div>{{ item.quantity }} x ${{ item.price }}</div>
                            <div class="remove-text" @click="cartStore.removeItem(index)">Remove</div>
                        </div>
                    </div>
                    
                    <button class="checkout-btn" @click="router.push('/Cart')">Checkout</button>
                    
                </div>
            </div>
        </div>
    </div>

    

</template>


<style scoped>
    .top-toolbar {
        position: fixed;
        top: 0;
        right: 0;
        padding: 8px 12px;
        background-color: transparent;
        display: flex;
        gap: 8px;
        z-index: 9999;
        border-bottom: 1px solid #ccc;
        border-left: 1px solid #ccc;
        border-bottom-left-radius: 8px;
        backdrop-filter: blur(6px);
    }

    .top-button {
        border: 1px solid #ccc;
        padding: 5px 10px;
        background-color: white;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    /* Slide-in Cart Panel */
    .cart-panel {
        position: fixed;
        top: 0;
        left: -300px;
        width: 300px;
        height: 100vh;
        background-color: black;
        color: white;
        transition: left 0.3s ease;
        z-index: 9998;
        display: flex;
        flex-direction: column;
        
    }
    
    .cart-panel.open {
        left: 0;
    }

    .cart-header {
        background-color: orange;
        padding: 10px;
        font-weight: bold;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .close-btn {
        background: none;
        border: none;
        font-size: 24px;
        color: black;
        cursor: pointer;
    }

    .cart-body {
        padding: 15px;
        flex: 1;
    }

    .cart-item {
        display: flex;
        gap: 10px;
        margin-bottom: 15px;
    }
    .item-image {
        width: 60px;
        height: 60px;
        object-fit: cover;
    }

    .item-info {
        flex: 1;
        font-size: 14px;
    }

    .remove-text {
        color: red;
        font-size: 13px;
        margin-top: 5px;
        cursor: pointer;
    }

    .remove-text:hover{
        opacity: 0.5;
    }

    .checkout-btn {
        width: 100%;
        background-color: black;
        border: 1px solid white;
        color: white;
        padding: 8px;
        font-weight: bold;
        cursor: pointer;
        margin-top: 20px;
    }

    .checkout-btn:hover{
        opacity: 0.5;
    }

    .empty-cart {
        color: white;
        font-weight: bold;
        padding: 20px 0;
    }

    .cart-overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(0, 0, 0, 0.3); /* 半透明遮罩 */
        z-index: 9997; /* 要比 panel 背景層低，panel 是 9998 */
    }

</style>