<script setup>
defineProps({
  title: {
    required: true,
    type: String
  }
})
</script>

<template>
  <el-card class="page-container">
    <template #header>
      <div
        style="
          display: flex;
          justify-content: space-between;
          align-items: center;
        "
      >
        <div class="card-header">
          <span>{{ title }}</span>
        </div>
        <div class="extra">
          <slot name="extra"></slot>
        </div>
      </div>
    </template>
    <!-- 具体内容 -->
    <slot></slot>
  </el-card>
</template>

<style scoped lang="scss">
.el-card {
  min-height: 100%;
}
</style>
