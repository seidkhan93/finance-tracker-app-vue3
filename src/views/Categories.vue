<template>
  <div>
    <div class="page-title">
      <h3>Категории</h3>
    </div>
    <section>
      <Loader v-if="loading"/>
      <div class="row" v-else>
        <CategoryCreate
          @updateData="fetchData"
        />

        <CategoryEdit
          :categories="categories"
          @updateData="fetchData"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import CategoryCreate from "@/components/CategoryCreate.vue";
import CategoryEdit from "@/components/CategoryEdit.vue";
import {onMounted, ref} from "vue";
import {useCategoriesStore} from "@/stores/categories.js";
import Loader from "@/components/app/Loader.vue";

const categories = ref([])

const loading = ref(true)

onMounted(() => {
  fetchData()
})

const fetchData = async() => {
  loading.value = true
  const categoriesStore = useCategoriesStore()

  try {
    categories.value = await categoriesStore.fetchCategory()
    loading.value = false
    console.log(categories)
  } catch(e){}
}


</script>
