<script setup>
import { baseURL } from '@/utils/request'
import axios from 'axios'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { RefreshLeft, Plus } from '@element-plus/icons-vue'
import {
  updateArtService,
  addArtService,
  getArtInfoService
} from '@/api/article.js'
import ChannelSelect from './ChannelSelect.vue'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
const openDrawer = ref(false) //控制抽屉开关
const originTitle = ref('')
const editerRef = ref() //富文本插件
const ruleFormRef = ref() //表格

const emit = defineEmits(['success'])
//抽屉按钮函数--已发布/草稿
const onPublish = async (string) => {
  formData.value.state = string
  //FormDate格式
  const fd = new FormData()
  for (let key in formData.value) {
    fd.append(key, formData.value[key])
  }
  ruleFormRef.value.validate()

  if (formData.value.id) {
    await updateArtService(fd)
    emit('success')
    ElMessage.success('编辑成功')
  } else {
    await addArtService(fd)
    emit('success', 'add')
    ElMessage.success('发布成功')
  }
  openDrawer.value = false
}

const open = async (row) => {
  openDrawer.value = true
  if (row.id) {
    originTitle.value = '编辑文章'
    //获取文章详情
    const res = await getArtInfoService(row.id)
    formData.value = res.data.data
    // 图片需要单独处理回显
    imgUrl.value = baseURL + formData.value.cover_img
    // 注意：提交给后台，需要的数据格式，是file对象格式
    // 需要将网络图片地址 => 转换成 file对象，存储起来, 将来便于提交
    const file = await imageUrlToFileObject(
      imgUrl.value,
      formData.value.cover_img
    )
    formData.value.cover_img = file
  } else {
    originTitle.value = '发布文章'
    formData.value = { ...formDataDefault }
    imgUrl.value = ''
    //⭐文章重置要注意
    editerRef.value?.setHTML('')
  }
}

//准备好数据
const formDataDefault = {
  title: '',
  cate_id: '',
  content: '', //内容
  cover_img: '', //封面图片
  state: '' //文章状态
}
const formData = ref({ ...formDataDefault })
//非空效验
const rules = ref({
  title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
  cate_id: [{ required: true, message: '请输入分类频道', trigger: 'blur' }],
  content: [{ required: true, message: '请输入内容', trigger: 'blur' }]
  // cover_img: [{ required: true, message: '请输入图片', trigger: 'blur' }]
})
//图片上传
const imgUrl = ref('')
const onSelectFile = (uploadFile) => {
  //本地
  imgUrl.value = URL.createObjectURL(uploadFile.raw)
  //用于上传
  formData.value.cover_img = uploadFile.raw
}
const beforeRemove = () => {
  imgUrl.value = '' // 清空预览图片
  return true // 返回 true 允许移除
}

// ⭐ 补齐缺失的：将网络图片地址转换为 File 对象的函数
async function imageUrlToFileObject(imageUrl, filename) {
  try {
    const response = await axios.get(imageUrl, { responseType: 'arraybuffer' })
    const blob = new Blob([response.data], {
      type: response.headers['content-type']
    })
    const file = new File([blob], filename, {
      type: response.headers['content-type']
    })
    return file
  } catch (error) {
    console.error('Error converting image URL to File object:', error)
    return null
  }
}

defineExpose({
  open
})
</script>

<template>
  <el-drawer v-model="openDrawer" size="50%" :title="originTitle">
    <el-form
      ref="ruleFormRef"
      style="max-width: 600px; margin-right: 15px"
      :model="formData"
      :rules="rules"
      label-width="100px"
    >
      <el-form-item label="文章标题" prop="title">
        <el-input
          v-model="formData.title"
          placeholder="请输入标题"
          autocomplete="off"
        />
      </el-form-item>
      <el-form-item label="文章分类" prop="cate_id">
        <ChannelSelect
          v-model="formData.cate_id"
          style="width: 100%"
        ></ChannelSelect>
      </el-form-item>
      <!-- 上传图片 -->
      <el-form-item label="文章封面">
        <el-upload
          :show-file-list="false"
          :auto-upload="false"
          :on-change="onSelectFile"
        >
          <img v-if="imgUrl" :src="imgUrl" />
          <el-icon v-else size="30px"><Plus /></el-icon>
        </el-upload>
        <el-button
          type="primary"
          @click="beforeRemove"
          style="margin: 150px 0px 0px 20px; font-size: 14px"
          plain
          :icon="RefreshLeft"
          size="small"
        ></el-button>
      </el-form-item>
      <!-- 自定义文本 -->
      <el-form-item label="文章内容" prop="content">
        <div class="editer">
          <QuillEditor
            theme="snow"
            v-model:content="formData.content"
            content-type="html"
            ref="editerRef"
          />
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('已发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>
:deep .el-upload {
  width: 178px;
  height: 178px;
  text-align: center;
  line-height: 178px;
  border: 1px dashed #ccc;
  cursor: pointer;
  overflow: hidden;
  border-radius: 5px;
  img {
    display: block;
    width: 100%;
    height: 100%;
    padding: 3px;
  }
  .el-icon {
    width: 30px;
    height: 30px;
    color: #ccc;
    &:hover {
      color: var(--el-color-primary);
    }
  }
  &:hover {
    border: 1px dashed var(--el-color-primary);
  }
}

.editer {
  width: 100%;
  :deep(.ql-container) {
    min-height: 200px;
  }
}
</style>
