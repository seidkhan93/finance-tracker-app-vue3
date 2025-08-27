import firebase from 'firebase/compat/app'
import {defineStore} from "pinia";
import {useErrorStore} from "@/stores/error.js";

export const useAuthStore=
  defineStore('auth',  () => {

    const errorStore = useErrorStore()
    async function login({email, password}) {
      try {
        await firebase.auth().signInWithEmailAndPassword(email, password)
      } catch (e) {
        errorStore.setError(e)
        throw e
      }
    }

    async function logout() {
      await firebase.auth().signOut()
    }

    async function register({email, password, name}) {
      try {
        await firebase.auth().createUserWithEmailAndPassword(email, password)
        const uid = await getUid()
        await firebase.database().ref(`/users/${uid}/info`).set({
          bill: 10000,
          name
        })
      } catch (e) {
        console.log(e, e.code, e.message)
        errorStore.setError(e)
        throw e
      }
    }

    function getUid() {
      const user = firebase.auth().currentUser
      return user ? user.uid : null
    }

    return {login, logout, register, getUid}

})
