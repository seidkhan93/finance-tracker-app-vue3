<template>
  <div>
    <div class="page-title">
      <h3>Новая запись</h3>
    </div>

    <Loader v-if="loading"/>

    <p class="center" v-else-if="!categories.length">Категорий пока нет. <router-link to="/categories">Добавить новую категорию</router-link></p>

    <form class="form" v-else @submit.prevent="submitHandler">
      <div class="input-field" >
        <select ref="select" v-model="category">
          <option
            v-for="cat in categories"
            :key="cat.id"
            :value="cat.id"
          >
            {{ cat.name }}
          </option>
        </select>
        <label>Выберите категорию</label>
      </div>

      <p>
        <label>
          <input
              class="with-gap"
              name="type"
              type="radio"
              value="income"
              v-model="picked"
          />
          <span>Доход</span>
        </label>
      </p>

      <p>
        <label>
          <input
              class="with-gap"
              name="type"
              type="radio"
              value="outcome"
              v-model="picked"
          />
          <span>Расход</span>
        </label>
      </p>

      <div class="input-field">
        <input
            id="amount"
            type="number"
            v-model="state.amount"
            :class="{invalid: v$.amount.$errors.length}"
        >
        <label for="amount">Сумма</label>
        <span
            class="helper-text invalid"
            v-for="err in v$.amount.$errors"
            :key="err.$uid"
        >
          {{err.$message}}
        </span>
      </div>

      <div class="input-field">
        <input
            id="description"
            type="text"
            v-model="state.description"
            :class="{invalid: v$.description.$errors.length}"
        >
        <label for="description">Описание</label>
        <span
            class="helper-text invalid"
            v-for="err in v$.description.$errors"
            :key="err.$uid"
        >
          {{err.$message}}
        </span>
      </div>

      <button class="btn waves-effect waves-light" type="submit">
        Создать
        <i class="material-icons right">send</i>
      </button>
    </form>
  </div>
</template>

<script setup>
import {computed, inject, onBeforeUnmount, onMounted, onUnmounted, reactive, ref} from "vue";
import {useCategoriesStore} from "@/stores/categories.js";
import {minValue, required} from "@vuelidate/validators";
import useVuelidate from "@vuelidate/core";
import {useInfoStore} from "@/stores/info.js";
import {useRecordStore} from "@/stores/record.js";
// import Loader from "@/components/app/Loader.vue";   //импорт необязателен так как Loader - глобальный компонент

const loading = ref(true)
const categories = ref([])
const select = ref(null)
const category = ref('')
const picked = ref('outcome')

const showMessage = inject('messageFn')

const infoStore = useInfoStore()
console.log(infoStore.info)
const personalBill = computed(() => infoStore.info.bill)

console.log('personalBill', personalBill.value)


const canCreateRecord = computed(() => {
  if(picked.value === 'income'){
    return true
  }

  return infoStore.info.bill >= state.amount

})


const state = reactive({
  amount: 1,
  description: ''
})

const rules = computed(() => ({
  amount: {required, minValue: minValue(1)},
  description: {required}
}))

const v$ = useVuelidate(rules, state)

const catStore = useCategoriesStore()
const recordStore = useRecordStore()



onMounted(async () => {

  try {
    categories.value = await catStore.fetchCategory()
    loading.value = false
    console.log(categories)

    if(categories.value.length){
      category.value = categories.value[0].id
    }

    setTimeout(() => {
      M.FormSelect.init(select.value)
      M.updateTextFields()
    }, 0)

  } catch(e){}

})

onBeforeUnmount(() => {
  if(select.value && select.value.destroy){
    // console.log(5555555, select.value.destroy)
    select.value.destroy()
  }
})

async function submitHandler() {
  const result = await v$.value.$validate()

  if(result) {
    console.log('validation success')
    if(canCreateRecord.value){
      try{
        await recordStore.createRecord({
          categoryId: category.value,
          amount: state.amount,
          description: state.description,
          type: picked.value,
          date: new Date().toJSON()
        })

        // const bill = picked.value === 'income'
        //     ? personalInfo.bill + state.amount
        //     : personalInfo.bill - state.amount

        let bill;

        if(picked.value === 'income'){
          bill = personalBill.value + state.amount;
        } else {
          bill = personalBill.value - state.amount;
        }

        console.log(bill);

        await infoStore.updateInfo({bill})
        showMessage('Запись успешно создана')
        v$.value.$reset() //сброс состояния валидации
        state.amount = 1
        state.description = ''
      } catch (e) {}
    } else{
      console.log('money in your bill is insufficient, fulfill your bill')
      showMessage(`Недостаточно средств на счете. [${state.amount - infoStore.info.bill}]`)
    }
  } else{
    console.log('validation error')
  }

}

</script>
