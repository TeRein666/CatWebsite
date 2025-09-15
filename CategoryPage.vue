<script setup>
import axios from 'axios'
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cartStore } from './cartstore'
import show_bottom from './show_bottom.vue'
import SearchBox from './SearchBox.vue'
import Top_select from './Top_select.vue'
import Right_side_select from './Right_side_select.vue'
import ShowCategories from './ShowCategories.vue'
import  Wait_pic  from '@/Catwebsite/Wait_pic/wait.jpg'


cartStore.init()

const route = useRoute()
const router = useRouter()

const slug = ref(route.params.slug)
const page  = ref(Number(route.query.page) || 1)

const cats = ref([])           // 全部資料
const totalCount = ref(0)
const pageSize = 20
const maxPage = computed(() => Math.max(1, Math.ceil(totalCount.value / pageSize)))

// Modal / 加入購物車（保留你的流程）
const showModal = ref(false)
const selectedProduct = ref(null)
const quantity_cat = ref(1)
const loading = ref(false)

const openModal = (cat) => { selectedProduct.value = cat; showModal.value = true }
const closeModal = () => { showModal.value = false; cartStore.showWarning = false;quantity_cat.value = 1 }
const increase = () => { quantity_cat.value++ }
const decrease = () => { if (quantity_cat.value > 1) quantity_cat.value-- }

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

// 依頁碼切 20 筆
const pagedCats = computed(() => {
  const start = (page.value - 1) * pageSize
  return cats.value.slice(start, start + pageSize)
})

// 抓資料（一次抓完該分類全部清單，前端分頁）
const fetchCats = async () => {
  const res = await axios.get(`https://localhost:7113/api/FetchAllCats`, {
    params: { category: slug.value }
  })
  cats.value = Array.isArray(res.data) ? res.data : (res.data?.data ?? [])
  totalCount.value = cats.value.length

  if (page.value > maxPage.value) {
    router.push({
      name: 'CategoryPage',
      params: { slug: slug.value },
      query: { page: maxPage.value }
    })
  }
}

onMounted(fetchCats)

watch(
  () => [route.params.slug, route.query.page],
  ([newSlug, newPage]) => {
    slug.value = newSlug
    page.value = Number(newPage) || 1
    fetchCats()
  }
)

// 分頁
const prevPage = () => {
  if (page.value > 1) {
    router.push({ name: 'CategoryPage', params: { slug: slug.value }, query: { page: page.value - 1 } })
  }
}
const nextPage = () => {
  if (page.value < maxPage.value) {
    router.push({ name: 'CategoryPage', params: { slug: slug.value }, query: { page: page.value + 1 } })
  }
}
</script>

<template>
  <div>
    <div class="container mt-5">
      <h1 class="text-center">CatWeb!!!</h1>
    </div>

    <Top_select />
    <Right_side_select /> 
    
    <!-- 🔧 新：雙欄版面，左側為側欄（含搜尋/分類），右側為商品清單 -->
    <div class="shop-layout">
      <!-- 左側欄位（帶黑色直線） -->
      
      
      <SearchBox />
      
      

      <!-- 右側商品區（永遠在黑線右邊） -->
      <main class="catalog">
        <div class="product-list">
          <div class="row g-4">
            <div
              class="col-md-3"
              v-for="(cat, index) in pagedCats"
              :key="'cat-' + ((page-1)*pageSize + index)"
            >
              <div class="card h-100">
                <div class="image-container">
                  <img
                    :src="`https://localhost:7113${cat.imageFront}`"
                    class="main-img card-img-top"
                    alt="cat"
                    @click="openModal(cat)"
                  />
                </div>
                <div class="card-body text-center">
                  <span class="title">{{ cat.name }}</span>
                  <div class="price">{{ cat.price }} USD</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 分頁 -->
        <div class="my-3 text-center">
          <div>第 {{ page }} / {{ maxPage }} 頁（共 {{ totalCount }} 筆，每頁 {{ pageSize }} 筆）</div>
          <button @click="prevPage" :disabled="page <= 1">上一頁</button>
          <button @click="nextPage" :disabled="page >= maxPage">下一頁</button>
        </div>
      </main>
    </div>

    <!-- Modal -->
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

    <show_bottom />
  </div>
</template>

<style scoped>
/* 🔧 新：主版面（左欄 + 右欄） */
.shop-layout{
  margin: 0 auto;
  display: flex;
  align-items: flex-start;
  gap: 24px;
  padding: 0 16px 32px;
}

/* 左側欄：固定寬度 + 黑色直線 */
.left-rail{
  width: 450px;
  border-right: 2px solid #000; /* 黑線在這裡 */
  position: sticky;
  top: 72px;                /* 視需要調整與上方距離 */
 

}

/* 右側商品區：會自動佔滿剩餘寬度，永遠在黑線右邊 */
.catalog{
  flex: 1;
  padding-left: 8px;        /* 與黑線留一點空隙 */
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

/* 商品卡片樣式（沿用/微調） */
.product-list { padding: 8px 0; }
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  font-family: monospace;
  overflow: hidden;
  transition: transform 0.3s ease;
}
.card:hover { transform: scale(1.02); }
.image-container img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  cursor: pointer;
  border-bottom: 1px solid #ccc;
}
.card-body .title { font-weight: bold; display: block; margin-bottom: 5px; font-size: 16px; }
.card-body .price { color: #333; font-size: 14px; }

/* Modal */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex; justify-content: center; align-items: center;
  z-index: 999;
}
.modal-content {
  background-color: white; padding: 20px; border-radius: 12px;
  max-width: 400px; width: 90%; text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
.modal-content img { max-width: 100%; height: auto; border-radius: 8px; margin-bottom: 10px; }
.modal-content button { margin: 5px; padding: 8px 16px; font-weight: bold; cursor: pointer; }
.addtocart, .closecat { transition: background-color 0.4s ease; }
.addtocart:hover { background-color: darkolivegreen; }
.closecat:hover { background-color: rgb(145, 112, 6); }

.quantity-control {
  display: flex; flex-direction: column; font-family: sans-serif;
  font-size: 14px; width: fit-content; align-items: center; margin: 0 auto;
}
.quantity-box {
  display: flex; align-items: center; margin-top: 5px;
  border: 1px solid #ccc; border-radius: 4px; overflow: hidden;
}
.quantity-box button {
  width: 36px; height: 36px; font-size: 18px; font-weight: bold;
  border: none; background-color: #eee; cursor: pointer; transition: opacity 0.3s ease;
  display: flex; justify-content: center; align-items: center;
}
.quantity-box button:hover { opacity: 0.7; }
.quantity-box input { width: 80px; height: 25px; text-align: center; border: none; font-size: 16px; background-color: white; }
.loading-img { width: 20px; height: 20px; animation: spin 1s linear infinite; vertical-align: middle; }
@keyframes spin { 100% { transform: rotate(360deg); } }

/* RWD：窄螢幕時改為上下排列，黑線改成橫線 */
@media (max-width: 992px){
  .shop-layout{ flex-direction: column; }
  .left-rail{
    width: 100%;
    border-right: none;
    border-bottom: 2px solid #000;
    padding-right: 0;
    padding-bottom: 12px;
    max-height: none;
    position: static;
  }
  .catalog{ padding-left: 0; padding-top: 12px; }
}
</style>
