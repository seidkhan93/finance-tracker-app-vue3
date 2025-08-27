<script setup>
import Navbar from "@/components/app/Navbar.vue";
import Sidebar from "@/components/app/Sidebar.vue";
import {computed, inject, onMounted, onUnmounted, ref, watch} from "vue";
import {useInfoStore} from "@/stores/info.js";
import messages from "@/utils/messages.js";
import {useErrorStore} from "@/stores/error.js";

const errorStore = useErrorStore()
const err = computed(() => errorStore.receivedError)
const errorFn = inject('errorDisplayFn')

watch(err, (newValue) => {
  console.log('MainLayout', newValue.code);
  errorFn(messages[newValue.code] || newValue.code);
})


const isOpen = ref(true)
const loading = ref(true)

const infoStore = useInfoStore()

onMounted( async () => {
  const infoObj = infoStore.info
  if (!Object.keys(infoObj).length) {
    await infoStore.fetchInfo()
  }
  loading.value = false
})

onUnmounted(() => {
  infoStore.clearInfo()
})

</script>

<template>
  <Loader v-if="loading"/>
  <div v-else class="app-main-layout">

    <Navbar @cake-click="isOpen = !isOpen"/>

    <Sidebar v-model="isOpen"/>

    <main class="app-content" :class="{full: !isOpen}">
      <div class="app-page">
        <router-view />
      </div>
    </main>

    <div class="fixed-action-btn">
      <router-link class="btn-floating btn-large blue" to="/record" v-tooltip="'Создать новую запись'">
        <i class="large material-icons">add</i>
      </router-link>
    </div>
  </div>
</template>

<style lang="scss">

</style>