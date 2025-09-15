<script setup>
    import Top_select from './Top_select.vue';
    import Top_pic from './Top_pic.vue';
    import Right_side_select from './Right_side_select.vue';
    import show_bottom from './show_bottom.vue';
    import cat_store_1 from './cat_store_1.vue';
</script>

<template>
    
     <div class="container mt-5">
        <h1 class="text-center">CatWeb!!!</h1>
    </div>

    <Top_select></Top_select>
    <Top_pic></Top_pic>
    <Right_side_select></Right_side_select>
    <cat_store_1></cat_store_1>
    <show_bottom></show_bottom>
    
</template>

<style scoped>
    :global(body){
        background-color: wheat;
    }


</style>