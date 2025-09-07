<template>
  <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
    <img :src="image" alt="article image" class="w-full h-48 object-cover" />
    <div class="p-4">
      <h3 class="font-bold text-lg mb-2">{{ title }}</h3>
      <p class="text-gray-600">{{ summary }}</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: String,
    summary: String,
    image: String,
  },
}
</script>
