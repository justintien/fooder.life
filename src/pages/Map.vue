<template>
  <div class="container mx-auto px-4 py-8">
    <h2 class="text-2xl font-bold mb-4">福德生活地圖</h2>

    <!-- 篩選分類 -->
    <div class="flex space-x-2 mb-4">
      <button v-for="cat in categories" :key="cat" @click="selectedCategory = cat"
        :class="selectedCategory === cat ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'"
        class="px-4 py-2 rounded transition">
        {{ cat }}
      </button>
    </div>

    <!-- Google 地圖 -->
    <GMapMap :center="mapCenter" :zoom="13" style="width: 100%; height: 500px;">
      <GMapMarker v-for="(place, index) in filteredPlaces" :key="index" :position="place.position"
        @click="activeInfo = index" />
      <GMapInfoWindow v-if="activeInfo !== null" :position="filteredPlaces[activeInfo].position" :opened="true"
        @closeclick="activeInfo = null">
        <div class="p-2">
          <h3 class="font-bold">{{ filteredPlaces[activeInfo].title }}</h3>
          <p class="text-sm">{{ filteredPlaces[activeInfo].summary }}</p>
          <a :href="filteredPlaces[activeInfo].link" class="text-blue-500 text-sm hover:underline">閱讀更多</a>
        </div>
      </GMapInfoWindow>
    </GMapMap>
  </div>
</template>

<script>
export default {
  data() {
    return {
      mapCenter: { lat: 25.0330, lng: 121.5654 },
      categories: ['食', '買', '住', '行', '樂'],
      selectedCategory: '食',
      activeInfo: null,
      places: [
        {
          title: '東區咖啡廳',
          summary: '小巧又文青的咖啡廳，適合午後放鬆。',
          category: '食',
          position: { lat: 25.041, lng: 121.543 },
          link: '#',
        },
        {
          title: '大安森林公園',
          summary: '簡單路線與景點推薦，感受都市中的綠意。',
          category: '食',
          position: { lat: 25.0339, lng: 121.5435 },
          link: '#',
        },
        {
          title: '士林夜市小吃',
          summary: '必嚐人氣小吃排行榜。',
          category: '食',
          position: { lat: 25.088, lng: 121.524 },
          link: '#',
        },
        {
          title: '捷運忠孝復興站',
          summary: '生活交通樞紐，附近商圈方便。',
          category: '行',
          position: { lat: 25.041, lng: 121.545 },
          link: '#',
        },
      ],
    }
  },
  computed: {
    filteredPlaces() {
      return this.places.filter(place => place.category === this.selectedCategory)
    },
  },
}
</script>
