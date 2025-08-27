// import './assets/main.css'
import 'materialize-css/dist/js/materialize.min.js'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import messagePlugin from "@/utils/message.plugin.js";

import firebase from 'firebase/compat/app'
import 'firebase/compat/auth'
import 'firebase/compat/database'
import Loader from "@/components/app/Loader.vue";
import Paginate from "vuejs-paginate-next";

const firebaseConfig = {
  apiKey: "AIzaSyBJr5nmK6VCIDxaiuZ8-oC2DqyRkvX2cBQ",
  authDomain: "crm-system-5ba89.firebaseapp.com",
  projectId: "crm-system-5ba89",
  storageBucket: "crm-system-5ba89.appspot.com",
  messagingSenderId: "185765151676",
  appId: "1:185765151676:web:bf6dbcd22b8ff0d4f721b9"
};

firebase.initializeApp(firebaseConfig)

const auth = firebase.auth()

let app;

auth.onAuthStateChanged(() => {
  if(!app) {
    app = createApp(App)
    app.component('Loader', Loader)
    app.component('Paginate', Paginate)
    app.use(createPinia())
    app.use(router)
    app.use(messagePlugin)
    app.directive('tooltip', {
      beforeMount(el, binding){
        M.Tooltip.init(el, {html: binding.value, position: binding.value === 'Создать новую запись' ? 'top': 'bottom'})
      },
      unmounted(el) {
        const tooltip = M.Tooltip.getInstance(el)

        if (tooltip && tooltip.destroy) {
          tooltip.destroy()
        }
      }
    })
    app.mount('#app')
  }
})

