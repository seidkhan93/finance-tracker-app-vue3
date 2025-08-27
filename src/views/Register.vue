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
          {{ error.$message}}
        </small>
      </div>

      <div class="input-field">
        <input
            id="name"
            type="text"
            class="validate"
            :class="{invalid: v$.name.$errors.length}"
            v-model.trim="state.name"
        >
        <label for="name">Имя</label>

        <small
            class="helper-text invalid"
            v-for="error in v$.name.$errors"
            :key="error.$uid"
        >
          {{error.$message}}
        </small>
      </div>
      <p>
        <label>
          <input type="checkbox" v-model="state.agree" />
          <span>С правилами согласен</span>
        </label>
      </p>
    </div>
    <div class="card-action">
      <div>
        <button
            class="btn waves-effect waves-light auth-submit"
            type="submit"
        >
          Зарегистрироваться
          <i class="material-icons right">send</i>
        </button>
      </div>

      <p class="center">
        Уже есть аккаунт?
        <router-link to="/login">Войти!</router-link>
      </p>
    </div>
  </form>
</template>

<script setup>
import {computed, onMounted, onUpdated, reactive, ref, watch} from "vue";
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";
import {email, minLength, required, helpers} from "@vuelidate/validators";
import useVuelidate from "@vuelidate/core";

const authStore = useAuthStore()
const router = useRouter()
const state = reactive({
  email: '',
  password: '',
  name: '',
  agree: false
})

const rules = computed(() => {
  return {
    email: {
      required,
      email,
      minLength: minLength(10),
    },
    password: {
      required,
      minLength: minLength(8)
    },
    name: {
      required
    },
    agree: {
      checkboxChecked: (value) => value
    }
  }
})

const v$ = useVuelidate(rules, state)


onUpdated(() => {
  console.log(v$.value.$errors)
})

async function submitHandler() {

  const result = await v$.value.$validate(); //v$ это ref
  if(result) {
    console.log('success')
    const formData = {
      email: state.email,
      password: state.password,
      name: state.name
    }

    console.log(formData)

    try {
      await authStore.register(formData)
      router.push('/')
    } catch (e) {

    }
  } else {
    console.log('validation error')
  }
}

</script>
