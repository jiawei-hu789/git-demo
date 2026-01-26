import { defineStore } from 'pinia'

export const useLayoutdStore = defineStore('layout',
  {
    state: () => {
      return { refresh: true, isFolding: false }
    }
  }
)