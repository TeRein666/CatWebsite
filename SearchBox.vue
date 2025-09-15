<script setup>
import { ref } from 'vue'
import ShowCategories from './ShowCategories.vue'

const keyword = ref('')
const result = ref('')

function performSearch() {
  result.value = keyword.value.trim()
}
</script>

<template>
  <div class="search-and-category">
    <div class="search-container">
      <input
        type="text"
        v-model="keyword"
        @keydown.enter="performSearch"
        class="search-box"
        placeholder="Search..."
      />
      
      
      <strong class="categories-label">Categories</strong>
      <ShowCategories></ShowCategories>
      
      
      <div class="search-result" v-if="result">
        你搜尋了：<strong>{{ result }}</strong>
      </div>
      
    </div>
    <button class="search-button" @click="performSearch">🔍</button>

     <div class="vertical-line"></div> 

    
  </div>
</template>



<style scoped>
.search-and-category {
  display: flex;
  align-items: flex-start;
  margin: 55px ;
  gap: 10px;
}

.search-box {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 100%;
}

.search-button {
  background: none;
  border: 1px solid #ccc;
  border-radius: 5px;
  cursor: pointer;
  padding: 6px 12px;
  font-size: 16px;
}

.vertical-line {
  width: 1px;
  height: 1500px;
  background-color: black;
  margin: 0 10px;
}

.categories-label {
    display: block;
    width: 300px;
    font-weight: bold;
    margin-top: 70px;
}


</style>
