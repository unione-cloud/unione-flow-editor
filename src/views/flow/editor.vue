<template>
  <div class="unione-flow-editor">

    <UFEditor ref="ufEditor" :value="ufmValue" :toolbar="toolbar" model="edit"></UFEditor>

  </div>
</template>
<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
import { Graph } from '@antv/x6'
import { UFEditor, registerNode, registerOpts } from 'unione-flow-vue'
import Custome from './node.vue'
import type { UFDefine, UFToolItem } from 'unione-flow-vue/dist/typing'
import flowJsonData from './data.json'

defineOptions({
  name: 'DemoIndex',
})

registerNode({
  shape: 'custom',
  component: Custome,
  icon: 'AndroidOutlined',
  width: 200,
  height: 90,
  data: {
    title: '自定义节点',
    info: '发起人'
  },
})

registerOpts({
  name: 'custom',
  title: '自定义节点',
  icon: 'AndroidOutlined',
  color: '#1890ff',
  // click:()=>{
  //   alert(22)
  // }
})

const toolbar = ref<any>([
  {
    widget: 'AndroidOutlined',
    name: 'custom',
    title: '自定义节点',
    location: 'left',
    props: {
      style: {
        color: '#1890ff',
      }
    },
  }
])

const ufEditor = ref()
const ufmValue = ref<UFDefine>(flowJsonData)

onMounted(() => {


})

</script>
<style lang="less" scoped>
.unione-flow-editor {
  height: 100%;
  overflow: hidden;


}
</style>