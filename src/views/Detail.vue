<template>
  <div>
    <Loader v-if="loading" />

    <div v-else-if="record">
      <div class="breadcrumb-wrap">
        <router-link to="/history" class="breadcrumb">История</router-link>
        <a @click.prevent class="breadcrumb">
          {{record.type === 'income' ? 'Доход' : 'Расход'}}
        </a>
      </div>
      <div class="row">
        <div class="col s12 m6">
          <div class="card" :class="{
            'red': record.type === 'outcome',
            'green': record.type === 'income'
          }">
            <div class="card-content white-text">
              <p>Описание: {{record.description}}</p>
              <p>Сумма: {{formatCurrency(record.amount)}}</p>
              <p>Категория: {{record.categoryName}}</p>

              <small>{{formatDate(record.date, 'datetime')}}</small>
            </div>
          </div>
        </div>
      </div>
    </div>

    <p class="center" v-else>Запись с id={{$route.params.id}} не найдена</p>

  </div>
</template>

<script setup>
import {onMounted, ref} from "vue";
import {useRoute} from "vue-router";
import {useRecordStore} from "@/stores/record.js";
import {useCategoriesStore} from "@/stores/categories.js";
import {formatCurrency, formatDate} from "../utils/utils.js";

const record = ref()
const loading = ref(true)

const route = useRoute()
const recordStore = useRecordStore()
const categoriesStore = useCategoriesStore()

onMounted(async () => {
  const id = route.params.id
  const initialRecord = await recordStore.fetchRecordById(id)
  const category = await categoriesStore.fetchCategoryById(initialRecord.categoryId)


  record.value = {
    ...initialRecord,
    categoryName: category.name
  }

  loading.value = false

})


</script>
