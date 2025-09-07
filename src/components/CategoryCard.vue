<template>
  <div class="bg-gray-100 hover:bg-gray-200 rounded-lg p-6 text-center cursor-pointer transition">
    <div class="text-4xl mb-2">{{ icon }}</div>
    <div class="text-lg font-semibold">{{ title }}</div>
  </div>
</template>

<script>
export default {
  props: {
    title: String,
    icon: String,
  },
}
</script>
