<script setup>
import {
  CaretBottom,
  SwitchButton,
  Crop,
  User,
  EditPen,
  Management,
  Promotion,
  UserFilled
} from '@element-plus/icons-vue'
import { onMounted, ref } from 'vue'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

const circleUrl = ref(
  'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'
)

//dropdown下拉框操作

const router = useRouter()
const handleCommand = async (command) => {
  if (command === 'logout') {
    await ElMessageBox.confirm('确认退出吗?', '温馨提示', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    })
    //退出函数
    userStore.removeToken()
    userStore.setUser({})
    router.push('/login')
  } else {
    router.push(`/user/${command}`)
  }
}

//user数据
const userStore = useUserStore()
onMounted(() => {
  userStore.getUser()
})
</script>

<template>
  <el-container class="common-layout">
    <!-- 左侧菜单 -->
    <el-aside width="200px">
      <div class="el-aside-logo"></div>
      <el-menu
        :default-active="$route.path"
        background-color="#232323"
        text-color="#fff"
        active-text-color="#ffd04b"
        router
      >
        <el-menu-item index="/article/channel">
          <el-icon><Management /></el-icon>
          <span>文章分类</span>
        </el-menu-item>
        <el-menu-item index="/article/manage">
          <el-icon><Promotion /></el-icon>
          <span>文章管理</span>
        </el-menu-item>
        <!-- 二级菜单 -->
        <el-sub-menu index="/user">
          <template #title>
            <el-icon><UserFilled /></el-icon>
            <span>个人中心</span>
          </template>
          <el-menu-item index="/user/profile">
            <el-icon><User /></el-icon>
            <span>基本资料</span>
          </el-menu-item>
          <el-menu-item index="/user/avatar">
            <el-icon><Crop /></el-icon>
            <span>更换头像</span>
          </el-menu-item>
          <el-menu-item index="/user/password">
            <el-icon><edit-pen /></el-icon>
            <span>重置密码</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <!-- 主体内容 -->
    <el-container>
      <!-- 头部 -->
      <el-header>
        <div>
          用户名: <strong>&nbsp;&nbsp;{{ userStore.user?.nickname }}</strong>
        </div>
        <el-dropdown
          placement="bottom-end"
          @command="handleCommand"
          trigger="click"
        >
          <span class="el-dropdown-link">
            <el-avatar
              shape="circle"
              size=""
              :src="userStore.user.user_pic || circleUrl"
            />
            <el-icon color="#999"><CaretBottom /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile" :icon="User"
                >基本资料</el-dropdown-item
              >
              <el-dropdown-item command="avatar" :icon="Crop"
                >更换头像</el-dropdown-item
              >
              <el-dropdown-item command="password" :icon="EditPen"
                >重置密码</el-dropdown-item
              >
              <el-dropdown-item command="logout" :icon="SwitchButton"
                >退出登录</el-dropdown-item
              >
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <router-view></router-view>
      </el-main>
      <el-footer>大事件 ©2026 Created by chen</el-footer>
    </el-container>
  </el-container>
</template>

<style scoped lang="scss">
.common-layout {
  height: 100vh;
}

.el-aside {
  background-color: #232323;
  //&表示父元素
  &-logo {
    background: url('@/assets/logo.png') no-repeat center/120px auto;
    height: 120px;
  }
  .el-menu {
    border-right: none;
  }
}

.el-header {
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  .el-dropdown {
    .el-dropdown-link {
      display: flex;
      align-items: center;
      gap: 10px;
      //有边框的时候注意消除
      &:focus,
      &:active {
        outline: none;
      }
    }
  }
}

.el-main {
  padding: 20px;
}

.el-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #666;
}
</style>
