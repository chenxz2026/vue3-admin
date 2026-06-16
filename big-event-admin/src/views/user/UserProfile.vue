<script setup>
import { updateUserInfo } from '@/api/user'
import { useUserStore } from '@/stores'
import logoImg from '@/assets/logo.png'
import { ref } from 'vue'

const formRef = ref()

const {
  user: { email, id, nickname, username },
  getUser
} = useUserStore()

const userInfo = ref({
  id,
  username,
  nickname,
  email
})

const formRule = ref({
  nickname: [
    { required: true, message: '请输入用户昵称', trigger: 'blur' },
    { min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入用户邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
})

//提交函数
const submitForm = async () => {
  await formRef.value.validate()
  await updateUserInfo(userInfo.value)
  ElMessage.success('更新成功')

  //记得更新pinia
  getUser()
}
</script>

<template>
  <PageContainer title="基本资料">
    <el-form
      ref="formRef"
      :rules="formRule"
      :model="userInfo"
      label-width="100px"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="登录名称">
            <el-input v-model="userInfo.username" disabled />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="用户昵称" prop="nickname">
            <el-input v-model="userInfo.nickname" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="用户邮箱" prop="email">
            <el-input v-model="userInfo.email" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item>
            <el-button type="primary" @click="submitForm">更新资料</el-button>
          </el-form-item>
        </el-col>
      </el-row>
      <br />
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
    </el-form>
  </PageContainer>
</template>
