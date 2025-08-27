import {defineStore} from "pinia";

export const useErrorStore = defineStore('error', {
  state: () => ({
    error: null
  }),

  actions: {
    setError(error){
      this.error = error
    },
    clearError() {
      this.error = null;
    }
  },

  getters: {
    receivedError: (state) => state.error // нужно использовать обычную функцию если хотим использовать "this", например для обращения к другим геттерам
  }


})