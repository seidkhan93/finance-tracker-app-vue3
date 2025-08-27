<script setup>
import {required, minValue, helpers} from "@vuelidate/validators"
import useVuelidate from "@vuelidate/core";
import {computed, inject, onMounted, onUpdated, reactive} from "vue";
import {useCategoriesStore} from "@/stores/categories.js";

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
  console.log(v$.value.$errors)
})

onMounted(() => {
  M.updateTextFields();
})

const messageFn = inject('messageFn')
const emit = defineEmits(['updateData'])

async function submitHandler() {
  const result = await v$.value.$validate()
  const categoriesStore = useCategoriesStore()

  if (result) {
    console.log('validation success')
    try {

      const objToServer = {
        name: state.name,
        limit: state.limit
      }
      const category = await categoriesStore.createCategory(objToServer)
      state.name = ''
      state.limit = 100
      v$.value.$reset() //сброс состояния валидации
      messageFn('Категория была создана')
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
        <h4>Создать</h4>
      </div>

      <form @submit.prevent="submitHandler">
        <div class="input-field">
          <input
              id="name"
              type="text"
              v-model.trim="state.name"
              :class="{invalid: v$.name.$errors.length}"
          >
          <label for="name">Название</label>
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
          Создать
          <i class="material-icons right">send</i>
        </button>
      </form>
    </div>
  </div>

</template>

<style scoped lang="scss">

</style>