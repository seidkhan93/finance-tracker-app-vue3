<template>
  <div>
    <div class="page-title">
      <h3>История записей</h3>
    </div>

    <div class="history-chart">
<!--        <canvas ref="canvas"></canvas>-->
          <Pie v-if="pieData" :data="pieData"/>

    </div>

    <Loader v-if="loading" />

    <p class="center" v-else-if="!records.length">
      Записей пока нет.
      <router-link to="/record">Добавьте первую</router-link>
    </p>

    <section v-else>
      <HistoryTable :records="itemsToShow"/>

      <Paginate
        v-model="page"
        :page-count="pageCount"
        :click-handler="pageChangeHandler"
        :prev-text="'Назад'"
        :next-text="'Вперед'"
        :container-class="'pagination'"
        :page-class="'waves-effect'"
      />

    </section>
  </div>
</template>

<script setup>
import HistoryTable from "@/components/HistoryTable.vue";
import {computed, onMounted, ref} from "vue";
import {useRecordStore} from "@/stores/record.js";
import {useCategoriesStore} from "@/stores/categories.js";
import {useRoute, useRouter} from "vue-router";
import {usePagination} from "@/use/pagination.js";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Pie } from 'vue-chartjs'

ChartJS.register(ArcElement, Tooltip, Legend)

//data
const loading = ref(true)
const records = ref([])
const categories = ref([])

//router
const route = useRoute()
const router = useRouter()


//chartData
const pieData = ref() //value is undefined


//pagination
const {page, pageCount, itemsToShow, pageChangeHandler, setupPagination} = usePagination()


//pinia
const recordStore = useRecordStore()
const categoriesStore = useCategoriesStore()


onMounted(async() => {
  categories.value = await categoriesStore.fetchCategory()  //all categories
  const recordsInitial = await recordStore.fetchRecords()
  records.value = recordsInitial.map(record => ({
    ...record,
    categoryName: categories.value.find(c => c.id === record.categoryId).name,
    typeClass: record.type === 'income' ? 'green' : 'red',
    typeText: record.type === 'income' ? 'Доход' : 'Расход',
  }))

  pieData.value = {
    labels: categories.value && categories.value.map(c => c.name),
    datasets: [{
      label: 'Расходы по категориям',
      data: categories.value && categories.value.map(c => {
        return records.value.reduce((total, r) => {
          if (r.categoryId === c.id && r.type === 'outcome') {
            total += +r.amount
          }
          return total
        }, 0)
      }),
      backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)'
      ],
      borderWidth: 1
    }]
  }


  setupPagination(records.value, 20)

  loading.value = false
})

</script>
