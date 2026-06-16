<script setup>
import { formatTime } from '@/utils/format.js'
import { deleteArt, getArtListService } from '@/api/article.js'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import { Edit, Delete } from '@element-plus/icons-vue'
import { computed, ref, watch } from 'vue'
import ChannelSelect from './components/ChannelSelect.vue'
import ArtEdit from './components/ArtEdit.vue'
import ArtPreview from './components/ArtPreview.vue'

const artList = ref([]) //文章列表
const total = ref(0) //总数
const language = ref('zh-cn')
const formRef = ref() //表单ref
const loading = ref(false)
const artEditRef = ref()
//参数
const params = ref({
  pagenum: 1, //当前页码数
  pagesize: 5, //每页文章数
  cate_id: '', //分类频道id
  state: '' //文章状态
})
const rules = ref({
  cate_id: [{ required: true, message: '请输入分类频道' }],
  state: [{ required: true, message: '请输入文章状态' }]
})

//切换语言
const locale = computed(() => (language.value === 'zh-cn' ? zhCn : en))
const toggleLanguage = () => {
  language.value = language.value === 'zh-cn' ? 'en' : 'zh-cn'
}

//添加
const addArt = () => {
  artEditRef.value.open({})
}
//编辑
const handleEdit = (row) => {
  artEditRef.value.open(row)
}
//删除
const handDelete = (row) => {
  ElMessageBox.confirm('确认删除吗', '请注意', {
    confirmButtonText: '确认',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      await deleteArt(`${row.id}`)
      ElMessage.success('删除成功')
      getArtList()
    })
    .catch(() => {
      ElMessage.info('删除操作已被取消')
    })
}

//初始化表格
const getArtList = async () => {
  loading.value = true
  const res = await getArtListService(params.value)
  artList.value = res.data.data
  total.value = res.data.total
  loading.value = false
}
getArtList()

//页码变换相关处理
const handleSizeChange = (val) => {
  params.value.pagesize = val
  params.value.pagenum = 1
}
const handleCurrentChange = (val) => {
  params.value.pagenum = val
}

//搜素实现
const handleSearch = async () => {
  try {
    await formRef.value.validate()
    params.value.pagenum = 1
    await getArtList()
  } catch (error) {
    ElMessage.error('请先选择必要的搜索条件')
  }
}
//搜索重置
const backNormal = () => {
  ;((params.value.cate_id = ''), (params.value.state = ''))
  getArtList()
}

// watch(
//   params,
//   () => {
//     if (params.value.cate_id === 100) {
//       params.value.cate_id = ''
//     }
//     getArtList()
//   },
//   { deep: true }
// )
watch(
  () => params.value.pagenum,
  () => {
    getArtList()
  }
)
watch(
  () => params.value.pagesize,
  () => {
    getArtList()
  }
)

const onSuccess = (type) => {
  if (type === 'add') {
    const lastpage = Math.ceil(total.value + 1 / params.value.pagesize)
    params.value.pagenum = lastpage
  }
  getArtList
}

const previewLink = ref()
const onPreview = (row) => {
  previewLink.value.open(row)
}
</script>

<template>
  <el-config-provider :locale="locale">
    <PageContainer title="文章管理" \>
      <el-button
        @click="toggleLanguage"
        type="primary"
        plain
        style="
          position: absolute;
          bottom: 50px;
          right: 10px;
          border: none;
          background: none;
          color: #85bfff;
          font-size: 14px;
        "
        >中/英</el-button
      >
      <template #extra>
        <el-button type="primary" @click="addArt">发布文章</el-button>
      </template>

      <!-- 具体内容--搜索框 -->
      <el-form
        inline
        ref="formRef"
        :hide-required-asterisk="true"
        :model="params"
        :rules="rules"
      >
        <el-form-item label="文章分类 " prop="cate_id">
          <ChannelSelect v-model="params.cate_id"></ChannelSelect>
        </el-form-item>
        <el-form-item label="发布状态: " prop="state">
          <el-select style="width: 200px" v-model="params.state">
            <el-option label="已发布" value="已发布"></el-option>
            <el-option label="草稿" value="草稿"></el-option>
          </el-select>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜素</el-button>
          <el-button @click="backNormal">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 具体内容--表格 -->
      <el-table :data="artList" style="width: 100%" v-loading="loading">
        <el-table-column label="文章标题" min-width="40%">
          <template #default="{ row }">
            <el-link type="primary" @click="onPreview(row)">{{
              row.title
            }}</el-link>
          </template>
        </el-table-column>
        <el-table-column prop="cate_name" label="分类" min-width="15%" />
        <el-table-column prop="pub_date" label="发表时间" min-width="15%">
          <template #default="{ row }">
            {{ formatTime(row.pub_date) }}
          </template>
        </el-table-column>
        <el-table-column prop="state" label="状态" min-width="15%" />
        <el-table-column label="操作" min-width="15%">
          <template #default="{ row }">
            <el-button
              type="primary"
              :icon="Edit"
              circle
              plain
              @click="handleEdit(row)"
            />
            <el-button
              type="danger"
              :icon="Delete"
              circle
              plain
              @click="handDelete(row)"
            />
          </template>
        </el-table-column>
        <template #empty>
          <el-empty description="没有数据" />
        </template>
      </el-table>

      <!-- 底部--分页部分 -->
      <div class="demo-pagination-block">
        <el-pagination
          v-model:current-page="params.pagenum"
          v-model:page-size="params.pagesize"
          :total="total"
          :page-sizes="[2, 3, 5, 10]"
          background
          layout="jumper,total, sizes, prev, pager, next "
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="
            justify-content: flex-end;
            padding: 20px 10px 0px 0px;
            text-align: center;
          "
        />
      </div>

      <!-- 弹窗--抽屉 -->
      <ArtEdit ref="artEditRef" @success="onSuccess"></ArtEdit>
      <!-- 弹窗--预览 -->
      <ArtPreview ref="previewLink"></ArtPreview>
    </PageContainer>
  </el-config-provider>
</template>

<style lang="scss" scoped>
:deep .el-table__row {
  td {
    padding: 15px 0;
  }
}
</style>
