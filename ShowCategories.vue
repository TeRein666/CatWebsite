<!-- src/Components/Categories.vue -->
<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const colors = ref([])
const genders = ref([])

const categories = [
  { name: "ALLCATS", slug: "AllCats" },
  { name: "White",   slug: "White"   },
  { name: "Grey",    slug: "Grey"    },
  { name: "Orange",  slug: "Orange"  },
  { name: "Black",   slug: "Black"   },
  { name: "Coffee",  slug: "Coffee"  },
  { name: "Black&White" , slug: "Black&White" },
  { name: "Coffee&White" , slug: "Coffee&White" },
  { name: "White&Grey" , slug: "White&Grey" },
  { name: "Orange&White" , slug: "Orange&White" },
  { name: "Girl",    slug: "Girl"    },
  { name: "Boy",     slug: "Boy"     }
]

const router = useRouter()

// （如果有要用 axios 去抓顏色 / 性別列表，可在這裡 onMounted）
onMounted(async () => {
  // colors.value = await axios.get('/api/colors').then(r=>r.data)
  // genders.value = await axios.get('/api/genders').then(r=>r.data)
})
</script>

<template>
  <div class="category-list">
    <ul class="list-unstyled">
      <li
        v-for="item in categories"
        :key="item.slug"
        class="category-item"
      >
        <router-link
          :to="{
            name: 'CategoryPage',
            params: { slug: item.slug },
            query:  { page: 1 }
          }"
          active-class="fw-bold text-primary"
        >
          {{ item.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style scoped>
  .category-item {
    padding: 4px 0;
    font-size: 14px;
  }
</style>
