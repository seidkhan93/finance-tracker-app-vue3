<script setup>
import {computed, ref} from "vue";
import {useInfoStore} from "@/stores/info.js";
import {formatCurrency} from "../utils/utils.js";

const props = defineProps(['rates'])
console.log(props.rates)

const infoStore = useInfoStore()


const currencies = ref(['KZT', 'USD', 'EUR'])

const base = computed(() => {
  return infoStore.info.bill/(props.rates['KZT']/props.rates['EUR'])
})

const getCurrency = (currency) => {
  const amount = base.value * props.rates[currency]
  return amount
}

</script>

<template>
  <div class="col s12 m6 l4">
    <div class="card light-blue bill-card">
      <div class="card-content white-text">
        <span class="card-title">Счет в валюте</span>

        <p
          class="currency-line"
          v-for="cur in currencies"
          :key="cur"
        >
          <span>{{ formatCurrency(getCurrency(cur), cur) }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>