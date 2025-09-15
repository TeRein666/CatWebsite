// src/hooks/useFetchCats.js
import { ref } from 'vue'
import axios from 'axios'

export function useFetchCats() {
  const cats = ref([])
  const totalPages = ref(1)

  const fetchCats = async (category, page = 1, pageSize = 10) => {
    try {
      const res = await axios.get('/api/cats', {
        params: { category, page, pageSize }
      })
      cats.value = res.data.items
      totalPages.value = res.data.totalPages
    }
    catch (err) {
      console.error(err)
    }
  }

  return { cats, totalPages, fetchCats }
}
