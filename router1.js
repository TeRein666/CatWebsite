import { createRouter, createWebHistory } from 'vue-router'
import Main from './main.vue'
import About from './About.vue'
import Categories from './Categories.vue'
import Cart from './Cart.vue'
import Login from './Login.vue'

import CategoryPage from './CategoryPage.vue'

const routes = [
  { path: '/', component: Main },
  { path: '/About', component: About },
  { path: '/Categories', name:'Categories' , component: Categories },
  { path: '/Cart', component: Cart },
  { path: '/Login', component: Login },
  
  { 
    path:'/Categories/:slug',
    name:'CategoryPage',
    component: CategoryPage,
    props:route => ({
      slug:route.params.slug,
      page:Number(route.query.page) || 1
    })
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
