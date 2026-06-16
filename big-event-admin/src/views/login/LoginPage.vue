<script setup>
import { userLoginService, userRegisterService } from '@/api/user'
// import { Edit, Plus } from '@element-plus/icons-vue'
import {
  CircleClose,
  CircleCheck,
  Histogram,
  Right,
  Back,
  Lock,
  User
} from '@element-plus/icons-vue'
import { watch, ref } from 'vue'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

// 注册or登录
const isRegister = ref(true)

// 表单数据
const ruleForm = ref({
  username: '',
  password: '',
  checked: '',
  // 注册相关数据
  repassword: '',
  age: ''
})
const checkAge = (rule, value, callback) => {
  setTimeout(() => {
    if (!Number.isInteger(value)) {
      ageRight.value = false
      callback(new Error('请输入数字'))
    } else {
      if (value < 18) {
        ageRight.value = false
        callback(new Error('需要满18岁'))
      } else {
        ageRight.value = true
        callback()
      }
    }
  }, 1000)
}
const ageRight = ref(false)
// 效验规则(可以非响应式)
const rules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '用户名必须是3-10位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      //   /s非空
      pattern: /^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'blur'
    }
  ],
  // 自定义校验(两次输入是否一致)
  repassword: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    {
      //   /s非空
      pattern: /^\S{6,15}$/,
      message: '密码必须是6-15位的非空字符',
      trigger: 'blur'
    },
    {
      validator: (rule, value, callback) => {
        if (value === '') {
          callback(new Error('请输入密码'))
        } else if (value !== ruleForm.value.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ],

  age: [
    { required: true, message: '请输入年龄', trigger: 'blur' },
    {
      validator: checkAge,
      trigger: 'blur'
    }
  ]
})

//dom元素  提交的时候效验
const form = ref()
const register = async () => {
  await form.value.validate()
  //登录校验
  await userRegisterService(ruleForm.value)
  ElMessage.success('注册成功')
  isRegister.value = true
}

//切换的时候重置表单内容
watch(isRegister, () => {
  //由于ref, 这里一定要写value
  ruleForm.value = {
    username: '',
    password: '',
    checked: '',
    // 注册相关数据
    repassword: '',
    age: ''
  }
})

const userStore = useUserStore()
const router = useRouter()
const login = async () => {
  await form.value.validate()
  const { data } = await userLoginService(ruleForm.value)
  userStore.setToken(data.token)
  ElMessage.success('登录成功')
  router.push('/')
}
</script>

<template>
  <div class="login-page">
    <el-row>
      <el-col :span="12" class="img"> </el-col>
      <el-col :span="6" class="form" :offset="3">
        <!-- 1.model
        2.rules
        3.prop
        4.v-model -->
        <!-- 登录 -->
        <el-form
          :model="ruleForm"
          :rules="rules"
          ref="form"
          size="large"
          autocomplete="off"
          v-if="isRegister"
        >
          <el-form-item>
            <h1>登录</h1>
          </el-form-item>
          <el-form-item prop="username">
            <el-input
              v-model="ruleForm.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="ruleForm.password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              type="password"
              show-password
            />
          </el-form-item>
          <el-form-item class="flex">
            <el-checkbox v-model="ruleForm.checked" name="type">
              记住我
            </el-checkbox>
            <el-link type="primary" underline="never">忘记密码?</el-link>
          </el-form-item>
          <el-form-item>
            <el-button color="#409eff" @click="login">登录</el-button>
          </el-form-item>
          <el-form-item class="back" @click="isRegister = false">
            <el-link type="info">注册</el-link>
            <el-icon><Right /></el-icon>
          </el-form-item>
        </el-form>

        <!-- 注册 -->
        <el-form
          :model="ruleForm"
          :rules="rules"
          ref="form"
          size="large"
          autocomplete="off"
          v-else
        >
          <el-form-item>
            <h1>注册</h1>
          </el-form-item>
          <el-form-item prop="username">
            <el-input
              v-model="ruleForm.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="ruleForm.password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>
          <el-form-item prop="repassword">
            <el-input
              v-model="ruleForm.repassword"
              placeholder="请再次输入密码"
              :prefix-icon="Lock"
            />
          </el-form-item>
          <el-form-item prop="age" class="flex" style="position: relative">
            <el-input
              v-model.number="ruleForm.age"
              placeholder="请输入年龄"
              :prefix-icon="Histogram"
            />
            <el-icon
              v-if="ageRight"
              style="position: absolute; right: 10px; color: green"
              ><CircleCheck
            /></el-icon>
            <el-icon
              v-else
              style="position: absolute; right: 10px; color: #f56c6c"
              ><CircleClose
            /></el-icon>
          </el-form-item>
          <el-form-item>
            <el-button color="#409eff" @click="register">注册</el-button>
          </el-form-item>
          <el-form-item class="back" @click="isRegister = true">
            <el-icon><Back /></el-icon>
            <el-link type="info">返回</el-link>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.login-page {
  background-color: #fff;
}
.img {
  background:
    url('@/assets/login_title.png') no-repeat 60% center / 240px auto,
    url('@/assets/login_bg.jpg') no-repeat center / cover;
  height: 100vh;
  border-radius: 0 20px 20px 0;
}

.el-form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  .el-form-item {
    width: 100%;
    text-align: left;
    .el-button {
      width: 100%;
      color: #fff;
    }
    .el-icon {
      color: #909399;
    }
  }
}
// scss变量是用$
//.el-form-item__content 是动态渲染出来的, 需要:deep, scss
.flex :deep(.el-form-item__content) {
  width: 100%;
  display: flex;
  justify-content: space-between;
}
</style>
