<script setup>
import {formatCurrency, formatDate} from "@/utils/utils.js";
import {useRouter} from "vue-router";

const router = useRouter()

 defineProps({
  records: {
    type: Array,
    required: true
  },
})

</script>

<template>
  <table>
    <thead>
    <tr>
      <th>#</th>
      <th>Сумма</th>
      <th>Дата</th>
      <th>Категория</th>
      <th>Тип</th>
      <th>Описание</th>
      <th>Открыть</th>
    </tr>
    </thead>

    <tbody>
    <tr v-for="(record, idx) in records">
      <td>{{idx+1}}</td>
      <td>{{formatCurrency(record.amount)}}</td>
      <td>{{formatDate(record.date, 'datetime')}}</td>
      <td>{{record.categoryName}}</td>
      <td>
        <span
            class="white-text badge"
            :class="record.typeClass"
        >
          {{record.typeText}}
        </span>
      </td>
      <td>{{record.description}}</td>
      <td>
        <button
            v-tooltip="'Просмотреть запись'"
            class="btn-small btn"
            @click="router.push('/detail/' + record.id)"
        >
          <i class="material-icons">open_in_new</i>
        </button>
      </td>
    </tr>
    </tbody>
  </table>
</template>

<style scoped lang="scss">

</style>