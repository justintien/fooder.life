import { createRouter, createWebHistory } from 'vue-router'

import Home from '../pages/Home.vue'
import Food from '../pages/Food.vue'
import Recreation from '../pages/Recreation.vue'
import House from '../pages/House.vue'
import Transport from '../pages/Transport.vue'
import Shop from '../pages/Shop.vue'
import Map from '../pages/Map.vue'

const routes = [
  { path: '/', component: Home },

  { path: '/map', component: Map },

  // 食衣住行樂
  { path: '/food', component: Food },
  { path: '/shop', component: Shop },
  { path: '/house', component: House },
  { path: '/transport', component: Transport },
  { path: '/recreation', component: Recreation },
]

const router = createRouter({
  // history: createWebHistory(),
  history: createWebHistory('/fooder.life/'), // 跟 base 對齊
  routes,
})

export default router
