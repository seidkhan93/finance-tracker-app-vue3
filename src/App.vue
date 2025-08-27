<script setup>
import {computed, onUpdated} from "vue";
import {useRoute} from "vue-router";

const route = useRoute()
const layout = computed(() => route.meta.layout)

</script>

<script>
import MainLayout from "@/layouts/MainLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";

export default {
  components: {
    MainLayout,
    AuthLayout
  }
}
</script>

<template>
  <component :is="layout + '-layout'"  v-if="layout"></component>
</template>

<style lang="scss">
@import "materialize-css/dist/css/materialize.min.css";
@import "assets/index.css";


</style>
