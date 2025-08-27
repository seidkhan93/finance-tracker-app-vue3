<template>
  <div>
    <div class="page-title">
      <h3>Планирование</h3>
      <h4>{{formatCurrency(bill)}}</h4>
    </div>

    <Loader v-if="loading" />
    <p class="center" v-else-if="!categories.length">Категорий пока нет. <router-link to="/categories">Добавить новую категорию</router-link></p>

    <section v-else>
      <div v-for="cat in categoriesDisplay" :key="cat.id" v-tooltip="cat.tooltip">
        <p>
          <strong>{{cat.name}}</strong>
          {{formatCurrency(cat.spend)}} из {{formatCurrency(cat.limit)}}
        </p>
        <div class="progress">
          <div
              class="determinate"
              :class="[cat.progressColor]"
              :style="{width: cat.progressPercent + '%'}"
          ></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {useInfoStore} from "@/stores/info.js";
import {computed, onMounted, ref} from "vue";
import {formatCurrency} from "@/utils/utils.js";
import {useCategoriesStore} from "@/stores/categories.js";
import {useRecordStore} from "@/stores/record.js";


const infoStore = useInfoStore()
const categoriesStore = useCategoriesStore()
const recordStore = useRecordStore()

const bill = computed(() => infoStore.info.bill)
const loading = ref(true)

const categories = ref([])
const categoriesDisplay = ref([])

onMounted(async() => {

  const categoriesFromServer = await categoriesStore.fetchCategory()
  const records = await recordStore.fetchRecords()

  if(categoriesFromServer && Array.isArray(categoriesFromServer)){
    categories.value = categoriesFromServer

  }

  categoriesDisplay.value = categories.value.map(cat => {
    const spend = records
        .filter(r => r.categoryId === cat.id)
        .filter(r => r.type === 'outcome')
        .reduce((total, record) => {
          return total += +record.amount
        }, 0)

    const percent = 100 * spend / cat.limit
    const progressPercent = percent > 100 ? 100 : percent
    const progressColor = percent < 60
        ? 'green'
        : percent < 100
            ? 'yellow'
            : 'red'

    const tooltipValue = cat.limit - spend
    const tooltip = `${tooltipValue < 0 ? 'Превышение на' : 'Осталось'} ${formatCurrency(Math.abs(tooltipValue))}`

    return {
      ...cat,
      progressPercent,
      progressColor,
      spend,
      tooltip
    }
  })

  loading.value = false


})



</script>
