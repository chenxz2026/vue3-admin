<script setup>
import { uploadAvatar } from '@/api/user'
import { useUserStore } from '@/stores'
import logoImg from '@/assets/logo.png'
import { Upload, Plus } from '@element-plus/icons-vue'
import PageContainer from '@/components/PageContainer.vue'
import { ref } from 'vue'

const userStore = useUserStore()
const imgUrl = ref(userStore.user.user_pic)
const toggle = ref(true)
const uploadRef = ref('')

const handleChange = (file) => {
  // URL格式的
  // imgUrl.value = URL.createObjectURL(file.raw)
  // base64格式的
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
  }
  toggle.value = false
}

const upload = async () => {
  // 传给后台
  await uploadAvatar(imgUrl.value)
  // 更新userStore
  userStore.user.user_pic = imgUrl.value
  ElMessage.success('头像更新成功')
  toggle.value = true
}
</script>

<template>
  <PageContainer title="更换头像">
    <el-row>
      <el-col :span="8">
        <el-upload
          ref="uploadRef"
          :on-change="handleChange"
          style="
            text-align: center;
            height: 200px;
            border: 1px dashed #d9d9d9;
            display: flex;
            align-items: center;
            justify-content: center;
          "
        >
          <el-image
            fit="cover"
            style="width: 100%; height: 200px"
            v-if="imgUrl"
            :src="imgUrl"
            class="avatar"
          />
          <el-icon v-else style="font-size: 24px; color: #8c939d"
            ><Plus
          /></el-icon> </el-upload
      ></el-col>
    </el-row>
    <br />
    <el-button
      @click="uploadRef.$el.querySelector('.el-upload__input').click()"
      type="primary"
      :icon="Plus"
      >选择图片</el-button
    >
    <el-button @click="upload" :disabled="toggle" type="success" :icon="Upload"
      >上传头像</el-button
    >
    <el-row>
      <el-col :span="18"> </el-col>
      <el-col :span="6">
        <el-image
          :src="logoImg"
          width="300px"
          style="margin: 50px 30px; background-color: #000"
        ></el-image
      ></el-col>
    </el-row>
  </PageContainer>
</template>
