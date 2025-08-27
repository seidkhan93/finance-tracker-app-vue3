<template>
  <ul class="sidenav app-sidenav" :class="{open: model}" >
    <router-link v-for="link in links" :key="link.url" custom v-slot="{navigate, isActive, href}" :to="link.url">
      <li :class="{active: isActive}">
        <a :href="href" @click="navigate" class="waves-effect waves-orange pointer">{{link.title}}</a>
      </li>
    </router-link>
  </ul>
</template>

<script setup>
import {ref} from "vue";


const links = ref([
  {title: 'Счет', url: '/'},
  {title: 'История', url: '/history'},
  {title: 'Планирование', url: '/planning'},
  {title: 'Новая запись', url: '/record'},
  {title: 'Категории', url: '/categories'}
])

const model = defineModel();

</script>