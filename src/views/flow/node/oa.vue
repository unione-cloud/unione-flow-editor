<template>
  <Node class="unione-flow-node-oa-approval node-box">
    <template #default="{ data, node }">
      <div class="head" :class="`node-${node.shape}`">
        <!-- 直接使用静态图标进行测试 -->
        <FormOutlined class="icon" />
        <span class="title">{{ data.title }}</span>
        <span v-if="data.status" class="status" :class="`status-${data.status}`">{{
          getStatusText(data.status) }}</span>
      </div>
      <div class="body" :class="`node-${node.shape}`">
        <div v-if="data.approver" class="approver">审批人：{{ data.approver }}</div>
        <div v-if="data.deadline" class="deadline">截止时间：{{ data.deadline }}</div>
        <div v-if="data.description" class="description">{{ data.description }}</div>
      </div>
    </template>
  </Node>
</template>
<script setup lang="ts">
import { Node } from 'unione-flow-vue'
import { inject } from 'vue';
import {
  FormOutlined,
  TeamOutlined,
  UserOutlined,
  AccountBookOutlined,
  FileDoneOutlined,
  CheckCircleOutlined
} from '@ant-design/icons-vue'

defineOptions({
  name: 'UnioneFlowNodeOaApproval',
})

/**
 * 获得流程图编辑器对象
 */
const flowGraph = inject<Function>('flowGraph')

/**
 * 节点颜色映射
 */
const oaNodeColors: Record<string, string> = {
  'oa-initiate': '#1890ff',
  'oa-department': '#52c41a',
  'oa-leader': '#722ed1',
  'oa-general-manager': '#fa8c16',
  'oa-finance': '#faad14',
  'oa-archive': '#8c8c8c'
}

/**
 * 根据节点类型获取图标
 */
const getNodeIcon = (nodeType: string) => {
  switch (nodeType) {
    case 'oa-initiate':
      return FormOutlined
    case 'oa-department':
      return TeamOutlined
    case 'oa-leader':
      return UserOutlined
    case 'oa-general-manager':
      return UserOutlined
    case 'oa-finance':
      return AccountBookOutlined
    case 'oa-archive':
      return FileDoneOutlined
    default:
      return FormOutlined
  }
}

/**
 * 根据节点类型获取头部样式
 */
const getHeadStyle = (nodeType: string) => {
  const color = oaNodeColors[nodeType] || '#1890ff'
  return {
    'backgroundImage': `linear-gradient(to right, ${color}, ${darkenColor(color, 0.15)})`,
    'borderLeft': `solid 2px ${color}`,
    'borderRight': `solid 2px ${darkenColor(color, 0.15)}`
  }
}

/**
 * 根据节点类型获取身体样式
 */
const getBodyStyle = (nodeType: string) => {
  const color = oaNodeColors[nodeType] || '#1890ff'
  return {
    'borderLeft': `solid 2px ${color}`,
    'borderRight': `solid 2px ${darkenColor(color, 0.15)}`,
    'borderBottom': `solid 2px ${darkenColor(color, 0.15)}`
  }
}

/**
 * 颜色加深函数
 */
const darkenColor = (color: string, amount: number) => {
  // 从十六进制颜色转换为RGB
  const hex = color.replace('#', '')
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)

  // 加深颜色
  const newR = Math.max(0, Math.floor(r * (1 - amount)))
  const newG = Math.max(0, Math.floor(g * (1 - amount)))
  const newB = Math.max(0, Math.floor(b * (1 - amount)))

  // 转换回十六进制
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`
}

/**
 * 获取状态文本
 */
const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    'pending': '待审批',
    'running': '审批中',
    'completed': '已完成',
    'rejected': '已拒绝',
    'backed': '已退回'
  }
  return statusMap[status] || '未知状态'
}
</script>
<style lang="less" scoped>
.unione-flow-node-oa-approval {
  width: 220px;
  background-color: #FFFFFF98;
  border-radius: 10px;

  .head {
    display: flex;
    flex-direction: row;
    padding: 5px 10px;
    background-image: linear-gradient(to right, #1890ff, #096dd9);
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
    border-top: solid 2px transparent;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
    height: 32px;
    /* 添加固定高度 */
    align-items: center;
    /* 确保内容垂直居中 */

    .icon {
      color: #fff;
      width: 20px;
      height: 20px;
      margin-right: 5px;
      font-weight: bold;
    }

    .title {
      font-size: 13px;
      font-weight: bold;
      color: #fff;
    }
  }

  .body {
    height: 80px;
    padding: 8px 10px;
    box-shadow: 0px 0px 10px 0px rgba(0, 0, 0, 0.1);
    border-bottom-left-radius: 10px;
    border-bottom-right-radius: 10px;
    font-size: 12px;
    line-height: 1.5;
    overflow-y: auto;
    /* 当内容超出时显示垂直滚动条 */

    .approver {
      color: #333;
      margin-bottom: 2px;
    }

    .deadline {
      color: #ff4d4f;
      margin-bottom: 2px;
    }

    .description {
      color: #666;
      margin-bottom: 2px;
    }
  }

  .head .status {
    font-size: 11px;
    padding: 2px 6px;
    border-radius: 10px;
    margin-left: 5px;
  }

  .head .status-pending {
    background-color: #faad14;
    color: #fff;
  }

  .head .status-running {
    background-color: #1890ff;
    color: #fff;
  }

  .head .status-completed {
    background-color: #52c41a;
    color: #fff;
  }

  .head .status-rejected {
    background-color: #f5222d;
    color: #fff;
  }

  .head .status-backed {
    background-color: #fa8c16;
    color: #fff;
  }

  // OA节点类型样式
  .head.node-oa-initiate {
    background-image: linear-gradient(to right, #1890ff, #096dd9);
    border-left: solid 2px #1890ff;
    border-right: solid 2px #096dd9;
  }

  .body.node-oa-initiate {
    border-left: solid 2px #1890ff;
    border-right: solid 2px #096dd9;
    border-bottom: solid 2px #096dd9;
  }

  .head.node-oa-department {
    background-image: linear-gradient(to right, #52c41a, #389e0d);
    border-left: solid 2px #52c41a;
    border-right: solid 2px #389e0d;
  }

  .body.node-oa-department {
    border-left: solid 2px #52c41a;
    border-right: solid 2px #389e0d;
    border-bottom: solid 2px #389e0d;
  }

  .head.node-oa-leader {
    background-image: linear-gradient(to right, #722ed1, #531dab);
    border-left: solid 2px #722ed1;
    border-right: solid 2px #531dab;
  }

  .body.node-oa-leader {
    border-left: solid 2px #722ed1;
    border-right: solid 2px #531dab;
    border-bottom: solid 2px #531dab;
  }

  .head.node-oa-general-manager {
    background-image: linear-gradient(to right, #fa8c16, #d46b08);
    border-left: solid 2px #fa8c16;
    border-right: solid 2px #d46b08;
  }

  .body.node-oa-general-manager {
    border-left: solid 2px #fa8c16;
    border-right: solid 2px #d46b08;
    border-bottom: solid 2px #d46b08;
  }

  .head.node-oa-finance {
    background-image: linear-gradient(to right, #faad14, #d48806);
    border-left: solid 2px #faad14;
    border-right: solid 2px #d48806;
  }

  .body.node-oa-finance {
    border-left: solid 2px #faad14;
    border-right: solid 2px #d48806;
    border-bottom: solid 2px #d48806;
  }

  .head.node-oa-archive {
    background-image: linear-gradient(to right, #8c8c8c, #595959);
    border-left: solid 2px #8c8c8c;
    border-right: solid 2px #595959;
  }

  .body.node-oa-archive {
    border-left: solid 2px #8c8c8c;
    border-right: solid 2px #595959;
    border-bottom: solid 2px #595959;
  }
}
</style>