<script setup>

import {computed, inject, onMounted, onUnmounted, onUpdated, reactive, ref, watch, watchEffect} from "vue";
import {helpers, minValue, required} from "@vuelidate/validators";
import useVuelidate from "@vuelidate/core";
import {useCategoriesStore} from "@/stores/categories.js";
const select = ref(null)

const props = defineProps(['categories'])

const firstOption = props.categories[0].id

const selectedCategoryId = ref(firstOption)

const state = reactive({
  name: '',
  limit: 100
})

const rules = computed(() => {
  return {
    name: {required: helpers.withMessage('Поле должно быть заполнено', required)},
    limit: {
      required: helpers.withMessage('Поле должно быть заполнено', required),
      minValue: helpers.withMessage(({$params}) => `Минимальное значение должно быть равным ${$params.min}`, minValue(30))
    }
  }
})

const v$ = useVuelidate(rules, state)

onUpdated(() => {
  // console.log(v$.value.$errors)
})

function selectChange(e) {
  // M.updateTextFields()

  selectedCategoryId.value = e.target.value
  console.log(123, selectedCategoryId.value)
  const selectedItem = props.categories.find(item => item.id === selectedCategoryId.value)
  if(selectedItem){
    state.name = selectedItem.name
    state.limit = selectedItem.limit
  }
}



onMounted(() => {
  M.FormSelect.init(select.value)
  M.updateTextFields()
  selectChange({target:{value: props.categories[0].id}})
})

onUnmounted(() => {
  if (select.value && select.value.destroy) {
    select.value.destroy()
  }
})

const messageFn = inject('messageFn')
const emit = defineEmits(['updateData'])

// watch(selectedCategoryId, (newValue) )

async function submitHandler() {
  const result = await v$.value.$validate()
  const categoriesStore = useCategoriesStore()

  if (result) {
    console.log('validation success')
    try {

      const objToServer = {
        name: state.name,
        limit: state.limit,
        id: selectedCategoryId.value
      }
      const category = await categoriesStore.updateCategory(objToServer)
      messageFn('Категория была обновлена')
      emit('updateData')
    } catch (e) {}

  } else {
    console.log('validation error')
  }
}

</script>

<template>
  <div class="col s12 m6">
    <div>
      <div class="page-subtitle">
        <h4>Редактировать</h4>
      </div>

      <form @submit.prevent="submitHandler">
        <div class="input-field" >
          <select ref="select" v-model="selectedCategoryId" @change="selectChange($event)">
            <option
              v-for="cat in categories"
              :key="cat.id"
              :value="cat.id"
            >
              {{cat.name}}
            </option>
          </select>
          <label>Выберите категорию</label>
        </div>

        <div class="input-field">
          <input
            type="text"
            id="name"
            v-model.trim="state.name"
            :class="{invalid: v$.name.$errors.length}"
          >
          <label for="name" :class="{active: state.name}">Название</label>
          <span
            v-for="error in v$.name.$errors"
            class="helper-text invalid"
            :key="error.$uid"
          >
            {{error.$message}}
          </span>
        </div>

        <div class="input-field">
          <input
            id="limit"
            type="number"
            v-model="state.limit"
            :class="{invalid: v$.limit.$errors.length}"
          >
          <label for="limit">Лимит</label>
          <span
            v-for="err in v$.limit.$errors"
            :key="err.$uid"
            class="helper-text invalid"
          >
            {{ err.$message }}
          </span>
        </div>

        <button class="btn waves-effect waves-light" type="submit">
          Обновить
          <i class="material-icons right">send</i>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">

</style>