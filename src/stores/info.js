import {defineStore} from "pinia";
import {useAuthStore} from "@/stores/auth.js";
import {computed, ref} from "vue";
import firebase from "firebase/compat/app";
import {useErrorStore} from "@/stores/error.js";

export const useInfoStore = defineStore('info', () => {
  const authStore = useAuthStore()
  const errorStore = useErrorStore()

  const info = ref({})

  const count = ref(5)

  const name = ref('Anton')
  const boydak = ref(false)

  const arr = ref([])

  // const receivedInfo = computed(() => info.value)


  function setInfo(information) {
    info.value = information
  }

  function clearInfo() {
    info.value = {}
  }

  async function fetchInfo() {
    try {
      const uid = await authStore.getUid()
      const info = (await firebase.database().ref(`/users/${uid}/info`).once('value')).val()
      setInfo(info)
    } catch (e) {
      console.log(e)
    }
  }

  async function updateInfo(toUpdate) {
    try{

      console.log(toUpdate)
      const uid = await authStore.getUid();
      const updateData = {...info.value, ...toUpdate };
      console.log(6666666666, updateData)

      await firebase.database().ref(`/users/${uid}/info`).update(updateData)
      setInfo(updateData)
    } catch (e) {
      errorStore.setError(e)
      throw e
    }
  }

  async function fetchCurrency(){
    try {
      const key = import.meta.env.VITE_APP_FIXER
      const res = await fetch(`http://data.fixer.io/api/latest?access_key=${key}&symbols=KZT,RUB,EUR,USD`)   //base will be EUR on free plan
      let json = await res.json()
      console.log('currenciesData', json)
      if(json && !json.success && json.error){ //if reached the limits of free plan there is an error
        json = {
          rates: {
            KZT: 487.0,
            EUR: 1,
            USD: 1.08
          }
        }
      }
      return json
    } catch (e){
      console.log('error', e)
    }

  }

  return {info, count, arr, name, boydak, setInfo, updateInfo, clearInfo, fetchInfo, fetchCurrency}

})