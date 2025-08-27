import {defineStore} from "pinia";
import {useAuthStore} from "@/stores/auth.js";
import {useErrorStore} from "@/stores/error.js";
import firebase from "firebase/compat/app";


export const useCategoriesStore =
  defineStore('categories', () => {
    const authStore = useAuthStore()
    const errorStore = useErrorStore()

    async function fetchCategory() {
      try {
        const uid = await authStore.getUid()
        const categories = (await firebase.database().ref(`/users/${uid}/categories`).once('value')).val() || {}
        return Object.keys(categories).map(key => ({...categories[key], id: key}))
      } catch (e) {
        errorStore.setError(e)
        throw e
      }
    }

    async function fetchCategoryById(id) {
      try {
        const uid = await authStore.getUid()
        const category = (await firebase.database().ref(`/users/${uid}/categories`).child(id).once('value')).val() || {}
        return {...category, id}
      } catch (e) {
        errorStore.setError(e)
        throw e
      }
    }

    async function updateCategory({name, limit, id}){
      try {
        const uid = await authStore.getUid()
        await firebase.database().ref(`/users/${uid}/categories`).child(id).update({name, limit})
      } catch (e) {
        errorStore.setError(e)
        throw e
      }
    }

    async function createCategory({name, limit}){
      try {
        const uid = await authStore.getUid()

        const category = await firebase.database().ref(`/users/${uid}/categories`).push({name, limit})
        return {
          name,
          limit,
          id: category.key
        }
      } catch (e) {
        errorStore.setError(e)
        throw e
      }
   }

    return {createCategory, fetchCategory, updateCategory, fetchCategoryById}

  })