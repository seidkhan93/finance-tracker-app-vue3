<template>
  <nav class="navbar orange lighten-1">
    <div class="nav-wrapper">
      <div class="navbar-left">
        <a href="#" @click.prevent="$emit('cake-click')">
          <i class="material-icons black-text">dehaze</i>
        </a>
        <span class="black-text">{{ formatDate(date, 'datetime') }}</span>
      </div>

      <ul class="right hide-on-small-and-down">
        <li>
          <a
              class="dropdown-trigger black-text"
              href="#"
              data-target="dropdown"
              ref="dropdown"
          >
            {{ profileInfo.name }}
            <i class="material-icons right">arrow_drop_down</i>
          </a>

          <ul id='dropdown' class='dropdown-content'>
            <li>
              <router-link to="/profile" class="black-text">
                <i class="material-icons">account_circle</i>Профиль
              </router-link>
            </li>
            <li class="divider" tabindex="-1"></li>
            <li>
              <a href="#" class="black-text" @click.prevent="logout">
                <i class="material-icons">assignment_return</i>Выйти
              </a>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>

import {computed, onMounted, onUnmounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import {formatDate} from "@/utils/utils.js";
import {useAuthStore} from "@/stores/auth.js";
import {useInfoStore} from "@/stores/info.js";

const dropdown = ref()
let initializedDropdown = ref()
const date = ref(new Date());
const intervalId = ref()

const router = useRouter()

const authStore = useAuthStore()

const infoStore = useInfoStore()

const profileInfo = computed(() => {
  return infoStore.info
})

const logout = async () => {
  await authStore.logout()
  router.push('/login?message=logout')
}


onMounted(() => {
  intervalId.value = setInterval(() => { date.value = new Date()}, 1000)
  initializedDropdown = M.Dropdown.init(dropdown.value, {
    constrainWidth: false
  });
})

onUnmounted(() => {
  clearInterval(intervalId.value)
  if(initializedDropdown && initializedDropdown.destroy){
    initializedDropdown.destroy()
  }
})



</script>