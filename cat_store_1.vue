<script setup>
    import axios from 'axios';
    import { ref ,onMounted,defineEmits,onUnmounted , watch } from 'vue';
    
    import { cartStore } from './cartstore';
    import  Wait_pic  from '@/Catwebsite/Wait_pic/wait.jpg'

    cartStore.init()

    const products = ref([])
    const showModal = ref(false);
    const selectedProduct = ref(null);
    const quantity_cat = ref(1)
    const loading = ref(false)

    
    const FetchProducts = async() => {    
        const res = await axios.get(`https://localhost:7113/api/CatProductList?sort=All`)
        products.value = res.data
    }
    
    const openModal = (product) => {
        selectedProduct.value = product;
        showModal.value=true;
    }
    //---------------------------------------------------------------------
    const closeModal = () => {
        showModal.value = false;
        cartStore.showWarning = false;
        quantity_cat.value = 1;
    }
    
    const delivercat = (name,price,img,color,quantity_cat,stock) => { 
        //傳物件
        loading.value = true

        setTimeout(() => {
            cartStore.addToCart({
                name,
                price,
                img,
                color,
                quantity_cat,
                stock
            })
            loading.value = false
        }, 500)
    }
    //-------------------------------------------------------------------
    const increase = () => {
        quantity_cat.value++
    }

    const decrease = () => {
        if (quantity_cat.value > 1) {
            quantity_cat.value--
        }
    }


    onMounted(FetchProducts)

</script>

<template>

    <div class="product-list container">
        <!-- 前 8 張：每列 4 個 -->
        <div class="row g-4">
            <div class="col-md-3" v-for="(product, index) in products.slice(0, 8)" :key="'first-' + index">
                <div class="card h-100">
                    <div class="image-container">
                        <img
                            :src="`https://localhost:7113${product.imageFront}`"
                            class="main-img card-img-top"
                            alt="product"
                            @click="openModal(product)"
                        />
                    </div>
                    <div class="card-body text-center">
                        <span class="title">{{ product.name }}</span>
                        <div class="price">{{ product.price }} USD</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 後 9 張：每列 3 個 -->
        <div class="row g-4 mt-4">
            <div class="col-md-4" v-for="(product, index) in products.slice(8 , 17)" :key="'last-' + index">
                <div class="card h-100">
                    <div class="image-container">
                        <img
                            :src="`https://localhost:7113${product.imageFront}`"
                            class="main-img card-img-top"
                            alt="product"
                            @click="openModal(product)"
                        />
                    </div>
                    <div class="card-body text-center">
                        <span class="title">{{ product.name }}</span>
                        <div class="price">{{ product.price }} USD</div>
                    </div>
                </div>
            </div>
        </div>

    </div>

    
    
    <!-- 點開頁面畫面 -->
    <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal-content">
            <img :src="`https://localhost:7113${selectedProduct.imageFront}`" alt="cat" />
            <h2>{{ selectedProduct.name }}</h2>
            <p>{{ selectedProduct.description }}</p>
            <p><strong>Price:</strong> {{ selectedProduct.price }} USD</p>
                <div class="quantity-control">
                    <label>Quantity</label>
                    <div class="quantity-box">
                        <button @click="decrease">-</button>
                        <input type="text" :value="quantity_cat"/>
                        <button @click="increase">+</button>
                    </div>
                </div>
            <button class="addtocart" @click="delivercat(selectedProduct.name,selectedProduct.price,selectedProduct.imageFront,selectedProduct.color,quantity_cat,selectedProduct.stock)" :disabled="loading">
                <div v-if="loading">
                    <img :src=Wait_pic alt="loading" class="loading-img me-2" />
                    Joining...
                </div>
                <div v-else>
                    Add to cart
                </div>

            </button>

            <button class="closecat" @click="closeModal">close</button>
            <div class="stock-warning" v-if="cartStore.showWarning" ><p>Not enough stock.<br>Please adjust your quantity.</p></div>
        </div>
    </div>

</template>

<style scoped>
    .product-list {
        padding: 20px;
        max-width: 1200px;
        margin: 0 auto;
    }

    .card {
        border: 1px solid #ccc;
        border-radius: 8px;
        font-family: monospace;
        overflow: hidden;
        transition: transform 0.3s ease;
    }

    .card:hover {
        transform: scale(1.02);
    }

    .image-container img {
        width: 100%;
        height: 180px;
        object-fit: cover;
        cursor: pointer;
        border-bottom: 1px solid #ccc;
    }

    .big-card .image-container img {
        height: 220px;
    }

    .card-body .title {
        font-weight: bold;
        display: block;
        margin-bottom: 5px;
        font-size: 16px;
    }

    .card-body .price {
        color: #333;
        font-size: 14px;
    }

    .row.g-3 {
        --bs-gutter-x: 16px;
        --bs-gutter-y: 16px;
    }

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.6);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 999;
    }

    .modal-content {
        background-color: white;
        padding: 20px;
        border-radius: 12px;
        max-width: 400px;
        width: 90%;
        text-align: center;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }

    .modal-content img {
        max-width: 100%;
        height: auto;
        border-radius: 8px;
        margin-bottom: 10px;
    }

    .modal-content button {
        margin: 5px;
        padding: 8px 16px;
        font-weight: bold;
        cursor: pointer;
    }

    .addtocart,
    .closecat {
        transition: background-color 0.4s ease;
    }

    .addtocart:hover {
        background-color: darkolivegreen;
    }

    .closecat:hover {
        background-color: rgb(145, 112, 6);
    }

    .quantity-control {
        display: flex;
        flex-direction: column;
        font-family: sans-serif;
        font-size: 14px;
        width: fit-content;
        align-items: center;
        margin: 0 auto;
    }

    .quantity-box {
        display: flex;
        align-items: center;
        margin-top: 5px;
        border: 1px solid #ccc;
        border-radius: 4px;
        overflow: hidden;
    }

    .quantity-box button {
        width: 36px;
        height: 36px;
        font-size: 18px;
        font-weight: bold;
        border: none;
        background-color: #eee;
        cursor: pointer;
        transition: opacity 0.3s ease;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .quantity-box button:hover {
        opacity: 0.7;
    }

    .quantity-box input {
        width: 80px;
        height: 25px;
        text-align: center;
        border: none;
        font-size: 16px;
        background-color: white;
    }

    .stock-warning {
        background-color: #c0392b;
        color: white;
        padding: 5px 30px;
        border: 1px solid #b03a2e;
        text-align: center;
        font-family: Arial, sans-serif;
        font-size: 16px;
        width: fit-content;
        margin: 0 auto;
        height: auto;
        margin-top: 10px;
    }
    .loading-img {
        width: 20px;
        height: 20px;
        animation: spin 1s linear infinite;
        vertical-align: middle;
    }

    @keyframes spin {
        100% {
            transform: rotate(360deg);
        }
    }

</style>
