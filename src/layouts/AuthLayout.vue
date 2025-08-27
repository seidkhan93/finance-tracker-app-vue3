<script setup>
import {useErrorStore} from "@/stores/error.js";
import {computed, watch, inject} from "vue";
import messages from "@/utils/messages.js";

const errorStore = useErrorStore()

const err = computed(() => errorStore.receivedError)

const errorFn = inject('errorDisplayFn')

watch(err, (newValue) => {
  console.log('AuthLayout', newValue.code);
  errorFn(messages[newValue.code] || newValue.code);
})


</script>

<template>
  <div class="grey darken-1 empty-layout">
    <router-view />
  </div>
</template>

<style scoped lang="scss">

</style>