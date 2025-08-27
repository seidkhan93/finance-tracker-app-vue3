import {defineStore} from "pinia";
import {useAuthStore} from "@/stores/auth.js";
import firebase from "firebase/compat/app";
import {useErrorStore} from "@/stores/error.js";

export const useRecordStore=
  defineStore('record', () => {

    const authStore = useAuthStore()

    const errStore = useErrorStore()

    async function createRecord(record) {
      try {
        const uid = await authStore.getUid()
        return await firebase.database().ref(`/users/${uid}/records`).push(record)
      } catch (e) {
        console.log('error', e)
        errStore.setError(e)
        throw e
      }
    }

    async function fetchRecords() {
      try {
        const uid = await authStore.getUid()
        const records = (await firebase.database().ref(`/users/${uid}/records`).once('value')).val() || {}
        return Object.keys(records).map(key => ({...records[key], id: key}))
      } catch (e) {
        console.log('error', e)
        errStore.setError(e)
        throw e
      }
    }

    async function fetchRecordById(id) {
      try {
        const uid = await authStore.getUid()
        const record = (await firebase.database().ref(`/users/${uid}/records`).child(id).once('value')).val() || {}
        return {...record, id}
      } catch (e) {
        console.log('error', e)
        errStore.setError(e)
        throw e
      }
    }


    return {createRecord, fetchRecords, fetchRecordById}

  })