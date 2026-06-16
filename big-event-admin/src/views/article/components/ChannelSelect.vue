<script setup>
import { defineModel, onMounted, ref } from 'vue'
import { getChannelList } from '@/api/article'

const channelList = ref([])
const modelValue = defineModel() //defineModel更简洁

const getList = async () => {
  const { data } = await getChannelList()
  channelList.value = data.data
  // channelList.value.unshift({ id: 100, cate_name: '全部', cate_alias: 'all' })
}
onMounted(() => {
  getList()
})
</script>

<template>
  <!-- value值比较关键, select的返回值为value -->
  <el-select style="width: 200px" v-model="modelValue">
    <el-option
      v-for="item in channelList"
      :label="item.cate_name"
      :value="item.id"
      :key="item.id"
    ></el-option>
  </el-select>
</template>
