<template>
  <Node class="unione-flow-node-custom node-box">
    <template #default="{ data }">
      <div class="head">
        <AndroidOutlined class="icon" />
        <span class="title">{{ data.title }}</span>
      </div>
      <div class="body">{{ data.info }}</div>
    </template>
  </Node>
</template>
<script setup lang="ts">
import { Node } from 'unione-flow-vue'
import { inject, onMounted } from 'vue';
defineOptions({
  name: 'UnioneFlowNodeCustom',
})

/**
 * 获得流程图编辑器对象
 * 方法介绍：
 * getNodes:        获取所有节点
 * getRoutes:       获取所有路由
 * getJson:         获取流程图数据
 * onActiveNode:    监听当前活动节点变化
 * onActiveRoute:   监听当前活动路由变化
 * on:              监听事件(event:string,callback)
 * trigger:         触发事件(event:string,data:any)
 */
const flowGraph = inject<Function>('flowGraph')

/**
 * 获得当前活动节点对象
 */
const activeNode = inject<Function>('activeNode')

onMounted(() => {
  if (flowGraph) {
    const graph = flowGraph()
  }
  if (activeNode) {
    const node = activeNode()
  }
})

</script>
<style lang="less" scoped>
.unione-flow-node-custom {
  width: 200px;
  background-color: #FFFFFF98;
  border-radius: 10px;


  .head {
    display: flex;
    flex-direction: row;
    padding: 5px 10px;
    background-image: linear-gradient(to right, #e09d70, #e06614);
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
    border-top: solid 2px transparent;
    border-left: solid 2px #e09d70;
    border-right: solid 2px #e06614;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;

    .icon {
      color: #1890ff;
      width: 20px;
      height: 20px;
      margin-right: 5px;
      font-weight: bold;
    }

    .title {
      font-size: 13px;
      font-weight: bold;
      color: #000000;
    }
  }

  .body {
    height: 58px;
    padding: 5px 10px;
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
    border-left: solid 2px transparent;
    border-right: solid 2px transparent;
    border-bottom: solid 2px transparent;
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
  }
}
</style>