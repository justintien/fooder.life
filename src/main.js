import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import VueGoogleMaps from '@fawmi/vue-google-maps'
import router from './router'

const app = createApp(App)

app.use(router)
app.use(VueGoogleMaps, {
  load: {
    key: 'YOUR_GOOGLE_MAPS_API_KEY', // <- 替換成你的 Key
  },
})

app.mount('#app')
