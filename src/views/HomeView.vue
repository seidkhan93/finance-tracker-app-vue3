<template>
  <div>
    <div class="page-title">
      <h3>Счет</h3>

      <button class="btn waves-effect waves-light btn-small" @click="refresh">
        <i class="material-icons">refresh</i>
      </button>
    </div>

    <Loader v-if="loading" />

    <div v-else class="row">

      <HomeBill
        :rates="currency.rates"
      />

      <HomeCurrency
        :rates="currency.rates"
        :date="currency.date"
      />

    </div>
  </div>
</template>

<script setup>
import HomeBill from "@/components/HomeBill.vue";
import HomeCurrency from "@/components/HomeCurrency.vue";
import {onMounted, ref} from "vue";
import {useInfoStore} from "@/stores/info.js";

const loading = ref(true)
const currency = ref()
const infoStore = useInfoStore()

const refresh = async () => {
  loading.value = true
  currency.value = await infoStore.fetchCurrency()
  loading.value = false
}

onMounted(async() => {
  currency.value = await infoStore.fetchCurrency()
  loading.value = false
})

// defineOptions({
//   name: 'HomeView'  // если нужно включить что-то из Options API что не получается через composition API.
//                     // можно так писать начиная с vue 3.3, вместо отдельного script тега.
// })

</script>
