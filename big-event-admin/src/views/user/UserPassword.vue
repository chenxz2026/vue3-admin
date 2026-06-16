<script setup>
import { useRouter } from 'vue-router'
import { updatePassword } from '@/api/user'
import { useUserStore } from '@/stores'
import logoImg from '@/assets/logo.png'
import { ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'

const router = useRouter()
const userStore = useUserStore()
const data = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: ''
})

const formRule = ref({
  old_pwd: [
    { required: true, message: '请输入旧密码', trigger: 'blur' }
    // {
    //   validator: (rule, value, callback) => {
    //     if (value === '') {
    //       callback(new Error('请输入旧密码'))
    //     } else if (value !== userStore.user.password) {
    //       callback(new Error('旧密码错误'))
    //     } else {
    //       callback()
    //     }
    //   },
    //   trigger: 'blur'
    // }
  ],
  new_pwd: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    {
      min: 6,
      max: 20,
      message: '密码长度必须在6-20个字符之间',
      trigger: 'blur'
    },
    {
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入新密码'))
        } else if (value === data.value.old_pwd) {
          callback(new Error('新密码和原密码不能相同'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  re_pwd: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请确认新密码'))
        } else if (value !== data.value.new_pwd) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})

const formRef = ref()

//重置
const resetForm = () => {
  formRef.value.resetFields()
}

//提交修改
const submitForm = async () => {
  await formRef.value.validate()

  await updatePassword(data.value)
  ElMessage.success('密码修改成功')

  //1.重置个人信息
  userStore.setToken('')
  userStore.setUser('')
  //2.跳转
  router.push('/login')
}
</script>

<template>
  <PageContainer title="修改密码">
    <el-form label-width="100px" :rules="formRule" :model="data" ref="formRef">
      <el-row>
        <el-col :span="12">
          <el-form-item label="旧密码" prop="old_pwd">
            <el-input v-model="data.old_pwd" type="password" show-password />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="新密码" prop="new_pwd">
            <el-input v-model="data.new_pwd" type="input" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="确认新密码" prop="re_pwd">
            <el-input v-model="data.re_pwd" type="input" clearable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item>
        <el-button @click="submitForm" type="primary">修改密码</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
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
