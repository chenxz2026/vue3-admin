<script setup>
import { ref } from 'vue'
import { addChannelList, updateChannelList } from '@/api/article'
const dialogVisible = ref(false)
const ruleFrom = ref({
  cate_name: '', //分类名称
  cate_alias: '' //分类别名
})
const rules = ref({
  cate_name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    {
      pattern: /^\S{1,10}$/,
      message: '分类名必须是1-10位的非空字符',
      trigger: 'blur'
    }
  ],
  cate_alias: [
    { required: true, message: '请输入分类别名', trigger: 'blur' },
    {
      pattern: /^[a-zA-Z0-9]{1,15}$/,
      message: '分类名必须是1-15位的字母或数字',
      trigger: 'blur'
    }
  ]
})
const formRef = ref()

const open = (row) => {
  dialogVisible.value = true
  ruleFrom.value = row ? { ...row } : { cate_name: '', cate_alias: '' }
}

const onSubmit = async () => {
  await formRef.value.validate()
  if (ruleFrom.value.id) {
    await updateChannelList(ruleFrom.value)
    ElMessage.success('修改成功')
  } else {
    await addChannelList(ruleFrom.value)
    ElMessage.success('添加成功')
  }
  emit('getArticleList')
  dialogVisible.value = false
}

defineExpose({
  open
})

const emit = defineEmits(['getArticleList'])
</script>

<template>
  <el-dialog
    v-model="dialogVisible"
    :title="ruleFrom.id ? '编辑分类' : '添加分类'"
    width="30%"
    style="padding: 15px"
    @keyup.enter="onSubmit"
  >
    <template #default>
      <el-form
        ref="formRef"
        :model="ruleFrom"
        :rules="rules"
        label-width="100px"
        style="padding: 20px 30px 10px 0"
      >
        <el-form-item label="分类名称" prop="cate_name">
          <el-input v-model="ruleFrom.cate_name" placeholder="请输入分类名称" />
        </el-form-item>
        <el-form-item label="分类别名" prop="cate_alias">
          <el-input
            v-model="ruleFrom.cate_alias"
            placeholder="请输入分类别名"
          />
        </el-form-item>
      </el-form>
    </template>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 确认 </el-button>
      </div>
    </template>
  </el-dialog>
</template>
