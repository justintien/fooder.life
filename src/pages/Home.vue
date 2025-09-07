<template>
  <main class="flex-1 container mx-auto px-4 py-8">
    <!-- 導覽分類 -->
    <h1 class="text-3xl font-bold text-gray-800 mb-4">福德生活</h1>
    <p class="text-gray-600 mb-8">
      歡迎來到福德生活！這裡是我分享台北信義福德在地「食、買、住、行、樂」的經驗與心得，給在地人與旅客最真實的參考。
    </p>

    <div class="grid md:grid-cols-5 gap-6">
      <router-link to="/food" class="p-6 bg-white rounded-xl shadow hover:shadow-lg">
        <h2 class="text-xl font-semibold text-red-600">🍜 食</h2>
        <p class="text-gray-600">美食、餐廳、小吃與夜市</p>
        <CategoryCard title="食" icon="🍜" />
      </router-link>
      <router-link to="/shop" class="p-6 bg-white rounded-xl shadow hover:shadow-lg">
        <h2 class="text-xl font-semibold text-red-600">🛍️ 買</h2>
        <p class="text-gray-600">伴手禮、特色小店、購物</p>
        <CategoryCard title="買" icon="🛍️" />
      </router-link>
      <router-link to="/house" class="p-6 bg-white rounded-xl shadow hover:shadow-lg">
        <h2 class="text-xl font-semibold text-red-600">🏨 住</h2>
        <p class="text-gray-600">旅館、青旅、民宿體驗</p>
        <CategoryCard title="住" icon="🏠" />
      </router-link>
      <router-link to="/transport" class="p-6 bg-white rounded-xl shadow hover:shadow-lg">
        <h2 class="text-xl font-semibold text-red-600">🚇 行</h2>
        <p class="text-gray-600">捷運、公車、交通攻略</p>
        <CategoryCard title="行" icon="🚇" />
      </router-link>

      <router-link to="/recreation" class="p-6 bg-white rounded-xl shadow hover:shadow-lg">
        <h2 class="text-xl font-semibold text-red-600">🎉 樂</h2>
        <p class="text-gray-600">景點、活動、節慶</p>
        <CategoryCard title="樂" icon="🎡" />
      </router-link>
    </div>

    <!-- <section class="mb-12">
      <h2 class="text-2xl font-bold mb-4">探索福德生活</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        <CategoryCard title="食" icon="🍜" />
        <CategoryCard title="玩" icon="🎡" />
        <CategoryCard title="住" icon="🏠" />
        <CategoryCard title="行" icon="🚇" />
        <CategoryCard title="買" icon="🛍️" />
      </div>
    </section> -->

    <!-- 精選文章 -->
    <!-- <section>
      <h2 class="text-2xl font-bold mb-4">精選文章</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeaturedArticle title="隱藏版咖啡廳推薦" summary="台北東區一間小巧又文青的咖啡廳，適合午後放鬆。"
          image="https://source.unsplash.com/400x300/?coffee" />
        <FeaturedArticle title="大安森林公園散步指南" summary="簡單路線與景點推薦，感受都市中的綠意。"
          image="https://source.unsplash.com/400x300/?park" />
        <FeaturedArticle title="夜市小吃必吃清單" summary="從士林到寧夏夜市，必嚐人氣小吃排行榜。"
          image="https://source.unsplash.com/400x300/?street-food" />
      </div>
    </section> -->
  </main>
</template>

<script>
import CategoryCard from '../components/CategoryCard.vue'
import FeaturedArticle from '../components/FeaturedArticle.vue'

export default {
  components: {
    CategoryCard,
    FeaturedArticle,
  },
}
</script>
