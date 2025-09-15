<script setup>
    import Top_select from './Top_select.vue';
    import show_bottom from './show_bottom.vue';
    import Right_side_select from './Right_side_select.vue';

    
    
</script>

<template>
    <div class="container mt-5">
        <h1 class="text-center">CatWeb!!!</h1>
    </div>
    <Top_select></Top_select>
    <Right_side_select></Right_side_select>

    <div class="about-container">
        <section class="section">
            <h2 class="title">關於這個網站</h2>
            <p>
                源自對貓的深切熱愛，柔軟的毛、靈動的眼神，以及牠們獨立卻依賴的個性，是我創造這個網站的靈感起點。
                貓咪有時親密依偎，有時又孤傲獨行，這種矛盾的特質，正是我們對生活態度的詮釋。
            </p>
            <p>
                從 2025 年初，我們希望透過平台，連結每一位愛貓者的情感與故事。我們以貓為主角，結合風格設計與生活理念，打造獨一無二的商品與體驗。
                從品種、毛色到性格，每一隻貓都有牠獨特的價值與靈魂，我們希望把這份溫柔與個性傳遞給每一位顧客。
            </p>
            <p>
                我們不只是販售貓咪，更希望打造屬於「貓與人之間」的橋樑。因為我們相信 —— <strong>每隻貓，都值得一個真正的家。</strong>
            </p>
        </section>

    <section class="section">
        <h2 class="title">About Website</h2>
        <p>
            <strong>CatWebsite</strong> originates from a profound love for cats — their soft fur, curious eyes,
            and the contrast between independence and affection. Sometimes they seek your warmth, and sometimes they walk away.
            This duality is our reflection of life and identity.
        </p>
        <p>
            Since early 2025, we aim to build a platform that connects cat lovers through emotion, design, and shared values.
            Inspired by each cat’s unique breed, color, and character, we craft not just products, but meaningful experiences.
            Every cat tells a story — and we want that story to reach a home that understands.
        </p>
        <p>
            We are more than a cat seller. <br />
            We are a <strong>bridge between cats and hearts</strong>.<br />
            Because we believe — <em>every cat deserves a real home.</em>
        </p>
    </section>
  </div>
  <show_bottom></show_bottom>
</template>

<style scoped>
    .about-container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: 'Segoe UI', sans-serif;
  line-height: 1.8;
  color: #333;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  text-align: center;
  color: #222;
}

.section {
  margin-bottom: 40px;
}

strong {
  font-weight: bold;
  color: #444;
}

em {
  color: #666;
  font-style: italic;
}
</style>