<template>
  <form class="card auth-card" @submit.prevent="submitHandler">
    <div class="card-content">
      <span class="card-title">Домашняя бухгалтерия</span>

      <div class="input-field">
        <input
            id="email"
            type="text"
            v-model.trim="state.email"
            :class="{invalid: v$.email.$errors.length}"
        >
        <label for="email">Email</label>

        <small
          class="helper-text invalid"
          v-for="error in v$.email.$errors"
          :key="error.$uid"
        >
          {{error.$message}}
        </small>
      </div>

      <div class="input-field">
        <input
            id="password"
            type="password"
            :class="{invalid: v$.password.$errors.length}"
            v-model.trim="state.password"
        >
        <label for="password">Пароль</label>

        <small
          class="helper-text invalid"
          v-for="error in v$.password.$errors"
          :key="error.$uid"
        >
          {{error.$message}}
        </small>
      </div>
    </div>

    <div class="card-action">
      <div>
        <button
            class="btn waves-effect waves-light auth-submit"
            type="submit"
            :disabled="isSubmitDisabled"
        >
          Войти
          <i class="material-icons right">send</i>
        </button>
      </div>

      <p class="center">
        Нет аккаунта?
        <router-link to="/register">Зарегистрироваться</router-link>
      </p>
    </div>
  </form>
</template>

<script setup>
import {computed, onMounted, onUpdated, reactive, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import {email, minLength, required, helpers} from "@vuelidate/validators";
import useVuelidate from "@vuelidate/core";
import {useAuthStore} from "@/stores/auth.js";

const store = useAuthStore()
const router = useRouter()
const route = useRoute()
const state = reactive({
  email: '',
  password: ''
})

const isSubmitDisabled = ref(true)

// const onlyGmail = (value) => value.includes('@gmail.com')

const rules = computed(() => {
  return {
    email: {
      required,
      email,
      minLength: minLength(10),
      // onlyGmail: helpers.withMessage('Only gmail allowed', onlyGmail)
    },
    password: {
      required,
      minLength: minLength(8)
    }
  }
})

const v$ = useVuelidate(rules, state)

onMounted(async () => {
  const result = await v$.value.$validate(); //запускает валидаторы полей
  // if(route.query.message) {
  //   $message(route.query.message)
  // }
  if (result) {
    isSubmitDisabled.value = false
  } else {
    isSubmitDisabled.value = true
  }
})

onUpdated(() => {
  console.log(v$.value.$errors)
  isSubmitDisabled.value = !!v$.value.$errors.length
})


async function submitHandler() {

  const result = await v$.value.$validate(); //v$ это ref
  if(result) {
    console.log('success')
    const formData = {
      email: state.email,
      password: state.password
    }

    console.log(formData)
    try {
      await store.login(formData)
      router.push('/')
    } catch (e) {}
  } else {
    console.log('error')
  }
}

</script>

<script>
import messages from "@/utils/messages.js";

export default {
  mounted() {
    if(this.$route.query?.message && messages[this.$route.query?.message] ) {
      this.$message(messages[this.$route.query.message])
    }
  }
}

</script>
