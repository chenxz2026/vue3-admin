<script setup>
import { formatTime } from '@/utils/format'
import { baseURL } from '@/utils/request'
import { getArtInfoService } from '@/api/article'
import { ref } from 'vue'

const drawer = ref(false)
const info = ref({})
const open = async (row) => {
  drawer.value = true
  const res = await getArtInfoService(row.id)
  info.value = res.data.data
  info.value.pub_date = formatTime(info.value.pub_date)
  info.value.cover_img = baseURL + info.value.cover_img
  console.log(info.value)
}
defineExpose({
  open
})
</script>

<template>
  <el-drawer v-model="drawer" title="文章预览" size="50%">
    <el-descriptions
      :title="info.title"
      size="large"
      style="border-bottom: 1px solid #ccc"
      border
    >
      <el-descriptions-item label="作者"
        >{{ info.username }}
      </el-descriptions-item>
      <el-descriptions-item label="发布时间"
        >{{ info.pub_date }}
      </el-descriptions-item>
      <el-descriptions-item label="文章分类">
        <el-tag size="small">{{ info.cate_name }}</el-tag>
      </el-descriptions-item>
    </el-descriptions>
    <el-image
      style="width: 300px; margin: 15px 5px"
      :src="info.cover_img"
      fit="cover"
    />
    <div class="content" v-html="info.content"></div>
  </el-drawer>
</template>

<style scoped lang="scss">
:deep(.el-descriptions__title) {
  font-size: 30px;
}
// :deep .el-descriptions__table {
//   tr {
//     display: flex;
//     flex-wrap: wrap;
//     gap: 5px;
//     align-items: center;
//     text-align: center;
//   }
// }
</style>
