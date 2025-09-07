<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />

    <router-view />

    <Footer />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'

export default {
  components: {
    Navbar,
    Footer,
  },
}
</script>
