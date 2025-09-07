<template>
  <nav class="bg-white shadow-md sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
      <router-link to="/" class="text-xl font-bold text-red-600">
        福德生活
      </router-link>
      <div class="flex gap-6 text-gray-700 font-medium">
        <router-link to="/food" class="hover:text-red-600">食</router-link>
        <router-link to="/shop" class="hover:text-red-600">買</router-link>
        <router-link to="/house" class="hover:text-red-600">住</router-link>
        <router-link to="/transport" class="hover:text-red-600">行</router-link>
        <router-link to="/recreation" class="hover:text-red-600">玩</router-link>

      </div>
    </div>
  </nav>
</template>


<!-- <template>
  <nav class="bg-white shadow-md">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
      <div class="flex items-center space-x-2">
        <img src="/src/assets/logo.png" alt="Logo" class="w-10 h-10 rounded-full" />
        <span class="text-xl font-bold">福德生活</span>
      </div>
      <div class="space-x-4">
        <router-link to="/" class="text-gray-700 hover:text-gray-900">首頁</router-link>
        <router-link to="/map" class="text-gray-700 hover:text-gray-900">地圖</router-link>
        <a href="#" class="text-gray-700 hover:text-gray-900">關於我</a>
      </div>
    </div>
  </nav>
</template> -->
