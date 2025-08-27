import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import _ from "lodash";

export function usePagination() {

  //router
  const route = useRoute()
  const router = useRouter()

  //data
  const page = ref(+route.query.page || 1)
  // const pageSize = ref()
  const pageCount = ref(0)
  // const allItems = ref([])
  const allItemsChunked = ref([])
  const itemsToShow = ref([])

  const setupPagination = (allItems, pageSize) => {
    allItemsChunked.value = _.chunk(allItems, pageSize)  //  for example [[], []...]
    pageCount.value = _.size(allItemsChunked.value)        //number of pages in pagination
    itemsToShow.value = allItemsChunked.value[page.value - 1] || allItemsChunked.value[0]  //array of items to show in a page

  }

  function pageChangeHandler(page) {
    router.push(`${this.$route.path}?page=${page}`)
    itemsToShow.value = allItemsChunked.value[page - 1] || allItemsChunked.value[0]
  }

  return {
    page, pageCount, itemsToShow, pageChangeHandler, setupPagination
  }


}