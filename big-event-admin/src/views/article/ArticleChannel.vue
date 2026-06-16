<script setup>
import { deleteChannelList, getChannelList } from '@/api/article'
import { onMounted, ref } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import ChannelEdit from './components/ChannelEdit.vue'

const articleList = ref([])
const loading = ref(false)
const dialog = ref()

const getArticleList = async () => {
  loading.value = true
  const { data } = await getChannelList()
  loading.value = false
  articleList.value = data.data
}
onMounted(() => {
  getArticleList()
})

// 增/改/删
const handleAdd = () => {
  dialog.value.open()
}
const handleEdit = (row, index) => {
  dialog.value.open(row)
}
const handleDelete = async (row, index) => {
  await deleteChannelList(row.id)
  getArticleList()
}

// 重新渲染, 这里错了, 死循环了. 不能用watch监视回调函数里会变的值
// watch(articleList, () => {
//   getArticleList()
//   loading.value = false
// })
</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button type="primary" @click="handleAdd">添加分类</el-button>
    </template>
    <!-- 主体部分:表格/表格+分页 -->
    <el-table
      v-loading="loading"
      :data="articleList"
      stripe
      style="width: 100%; margin-top: 10px"
      :default-sort="{ prop: 'index', order: 'descending' }"
    >
      <el-table-column prop="index" label="序号" sortable width="100">
        <template #default="{ $index }">{{ $index + 1 }}</template>
      </el-table-column>
      <el-table-column prop="cate_name" label="分类名称" />
      <el-table-column prop="cate_alias" label="分类别名" />
      <!-- 自定义表格列 -->
      <el-table-column prop="address" label="操作" width="160">
        <template #default="{ row, $index }">
          <el-button
            type="primary"
            :icon="Edit"
            @click="handleEdit(row, $index)"
            circle
            plain
          >
          </el-button>
          <el-button
            type="danger"
            :icon="Delete"
            @click="handleDelete(row, $index)"
            circle
            plain
          >
          </el-button>
        </template>
      </el-table-column>

      <!-- 数据为空时的自定义插槽 -->
      <template #empty>
        <el-empty description="没有数据" />
      </template>
    </el-table>
    <!-- 弹窗 -->
    <ChannelEdit ref="dialog" @getArticleList="getArticleList"></ChannelEdit>
  </page-container>
</template>

<style scoped lang="scss">
:deep .el-table__row {
  td {
    padding: 15px 0px;
  }
}
</style>
