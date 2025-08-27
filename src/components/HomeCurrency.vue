<template>
  <div class="col s12 m6 l8">
    <div class="card orange darken-3 bill-card">
      <div class="card-content white-text">
        <div class="card-header">
          <span class="card-title">Курс валют</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Валюта</th>
              <th>Курс</th>
              <th>Дата</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="cur of currencies" :key="cur">
              <td>{{cur}}</td>
              <td>{{cur === 'EUR' ? `${rates['KZT'].toFixed(2)} KZT` : `${(rates['KZT']/rates['USD']).toFixed(2)} KZT` }}</td>
              <td>{{formatDate(Date(), 'date')}}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>

import {computed, ref} from "vue";
import {formatDate} from "../utils/utils.js";

const props = defineProps(['rates', 'date'])
const currencies= ref(['USD', 'EUR'])

// const currencyCourse = computed(() => {
//   return
// })

</script>

<style lang="scss" scoped>

</style>