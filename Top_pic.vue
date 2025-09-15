<script setup>
    import { ref, onMounted, onUnmounted } from 'vue'
    import  Img1  from '@/Catwebsite/Cat_top_pic/cat_1.jpg'
    import  Img2  from '@/Catwebsite/Cat_top_pic/cat_2.jpg'
    import  Img3  from '@/Catwebsite/Cat_top_pic/cat_3.jpg'
    import  Img4  from '@/Catwebsite/Cat_top_pic/cat_4.jpg'
    import  Img5  from '@/Catwebsite/Cat_top_pic/cat_5.jpg'
    import  Img6  from '@/Catwebsite/Cat_top_pic/cat_6.jpg'

    const images = [ Img1,Img2,Img3,Img4,Img5,Img6]
    

    const currentIndex = ref(0)
    let interval = null

    const goToSlide = (index) => {
        currentIndex.value = index
    }

    const startAutoSlide = () => {
        interval = setInterval(() => {
            currentIndex.value = (currentIndex.value + 1) % images.length
        }, 2000)
    }

    const stopAutoSlide = () => {
        clearInterval(interval)
    }

    onMounted(() => {
        startAutoSlide()
    })

    onUnmounted(() => {
        stopAutoSlide()
    })
</script>

<template>
  <div class="slider">
    <img :src="images[currentIndex]" class="main-image" />

    <div class="dots">
      <span
        v-for="(image, index) in images"
        :key="index"
        :class="['dot', { active: index === currentIndex }]"
        @click="goToSlide(index)"
      ></span>
    </div>
  </div>
</template>

<style scoped>
    .slider {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .main-image {
        width: 400px;
        height: auto;
        object-fit: cover;
        margin-bottom: 20px;
    }

    .dots {
        display: flex;
        justify-content: center;
        gap: 10px;
    }

    .dot {
        width: 12px;
        height: 12px;
        background-color: black;
        border-radius: 50%;
        opacity: 0.3;
        cursor: pointer;
        transition: opacity 0.3s;
    }

    .dot.active {
        opacity: 1;
    }
</style>
