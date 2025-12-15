<template>
  <div class="unione-flow-editor">
    <UFEditor ref="editorObj" :value="flowChart" :toolbar="toolbar" model="edit"></UFEditor>
  </div>
</template>
<script setup lang="ts">
import { UFEditor, registerNode, registerOpts } from 'unione-flow-vue'
import type { UFDefine } from 'unione-flow-vue/dist/typing'
import { onMounted, ref } from 'vue'
import flowJsonData from './oa.json'
import Custome from './node/node.vue'
import OaApprovalNode from './node/oa.vue'

defineOptions({
  name: 'DemoIndex',
})

/**
 * 注册自定义节点
 */
registerNode({
  shape: 'custom',                       //节点标识
  component: Custome,                    //节点组件
  icon: 'AndroidOutlined',               //节点图标
  width: 200,                            //节点宽度
  height: 90,                            //节点高度
  data: {                                //节点初始化数据
    title: '自定义节点',
    body: '发起人'
  },
  props: {                                // 节点属性架构  基础信息-base，高级设置-advanced，流程通知-notice，超时设置-time
    // 属性path -> 属性控件定义{}
    // 属性path:false 表示隐藏预设属性 ，eg： time:false 隐藏整个超时设置
    // 属性path:{merge:'override'}        如果属性path已存在，并设置合并方式为 override 表示完全覆盖预设属性，不设置表示合并
    // 属性path:{parent:'xxx.yyy'}        表示将属性path添加到xxx.yyy属性下面，作为子属性
    // 属性path:{after:'xxx.yyy'}         表示将属性path添加到xxx.yyy属性后面，作为兄弟属性
    'base.approve.specify': {
      title: '指定审批人',                 // 属性标题
      name: 'approve.specify',            // 指定属性名称，可覆盖预设名称
      control: 'a-textarea',              // 属性设置控件名称，vue全局注册
      after: 'base.approve.handlerType',  // 指定当前属性显示位置，在base.approve.handlerType后面显示
      props: {                            // 属性设置控件属性
        required: true,
        help: '通过选定的成员，作为审批人'
      },
      event: {
        /**
         * 动态显示/隐藏逻辑
         * @param val       属性值
         * @param formValue 表单值
         * @return true-显示，false-隐藏
         */
        visible: (val: any, formValue: any) => {
          // 根据业务逻辑判断是否显示
          return formValue.approve?.handlerType === 'specify'
        },
        /**
         * 动态设置属性标题
         * @param val       属性值
         * @param formValue 表单值
         * @return 返回性标题
         */
        title: (val: any, formValue: any) => {
          // 根据业务动态显示属性标题
          return '指定审批人'
        },
        /**
         * 校验属性是否必填
         * @param val       属性值
         * @param formValue 表单值
         * @return true-必填，false-非必填
         */
        required: (val: any, formValue: any) => {
          // 根据业务逻辑判断是否必填
          return true
        },
        /**
         * 监听属性值变化
         * @param val       属性值
         * @param formValue 表单值
         */
        change: (val: any, formValue: any) => {
          // 业务处理逻辑
        },
        /**
         * 校验指定审批人是否为空
         * @param val       属性值
         * @param formValue 表单值
         * @returns 校验异常信息 false表示校验通过
         */
        validate: (val: any, formValue: any) => {
          if (!val) {
            return '指定审批人不能为空'
          }
          // 其他复杂业务逻辑
          return false
        }
      }
    },
  }
})

// 注册OA审批节点类型
const oaNodeTypes = [
  {
    shape: 'oa-initiate',
    title: '公文发起',
    icon: 'FormOutlined',
    data: {
      title: '公文发起',
      description: '发起新的公文审批流程',
      formType: 'dynamic'
    }
  },
  {
    shape: 'oa-department',
    title: '部门审批',
    icon: 'TeamOutlined',
    data: {
      title: '部门审批',
      approver: '部门经理',
      deadline: '3个工作日',
      description: '部门负责人审批',
      formType: 'dynamic'
    }
  },
  {
    shape: 'oa-leader',
    title: '分管领导审批',
    icon: 'UserOutlined',
    data: {
      title: '分管领导审批',
      approver: '分管领导',
      deadline: '5个工作日',
      description: '分管领导审批',
      formType: 'dynamic'
    }
  },
  {
    shape: 'oa-general-manager',
    title: '总经理审批',
    icon: 'UserOutlined',
    data: {
      title: '总经理审批',
      approver: '总经理',
      deadline: '7个工作日',
      description: '总经理审批',
      formType: 'dynamic'
    }
  },
  {
    shape: 'oa-finance',
    title: '财务审批',
    icon: 'AccountBookOutlined',
    data: {
      title: '财务审批',
      approver: '财务总监',
      deadline: '3个工作日',
      description: '财务部门审批',
      formType: 'dynamic'
    }
  },
  {
    shape: 'oa-archive',
    title: '归档',
    icon: 'FileDoneOutlined',
    data: {
      title: '归档',
      description: '公文归档保存',
      formType: 'dynamic'
    }
  }
]

// 注册所有OA审批节点
oaNodeTypes.forEach(type => {
  registerNode({
    shape: type.shape,
    component: OaApprovalNode,
    icon: type.icon,
    width: 220,
    height: 113,
    data: type.data,
    props: {
      // 基础信息
      'base.approver': {
        title: '审批人',
        control: 'a-input',
        props: {
          placeholder: '请输入审批人姓名或部门'
        },
        event: {
          visible: (val: any, formValue: any) => {
            // 公文发起和归档节点不需要审批人
            return ['oa-initiate', 'oa-archive'].indexOf(formValue.shape) === -1
          },
          required: (val: any, formValue: any) => {
            return ['oa-initiate', 'oa-archive'].indexOf(formValue.shape) === -1
          }
        }
      },
      'base.deadline': {
        title: '审批期限',
        control: 'a-select',
        props: {
          options: [
            { value: '1', label: '1个工作日' },
            { value: '3', label: '3个工作日' },
            { value: '5', label: '5个工作日' },
            { value: '7', label: '7个工作日' },
            { value: '14', label: '14个工作日' }
          ]
        },
        event: {
          visible: (val: any, formValue: any) => {
            // 公文发起和归档节点不需要审批期限
            return ['oa-initiate', 'oa-archive'].indexOf(formValue.shape) === -1
          }
        }
      },
      'base.description': {
        title: '节点描述',
        control: 'a-textarea',
        props: {
          placeholder: '请输入节点描述信息',
          rows: 3
        }
      },
      // 高级设置
      'advanced.notify.enable': {
        title: '启用通知',
        control: 'a-switch',
        props: {
          defaultChecked: true
        }
      },
      'advanced.notify.type': {
        title: '通知方式',
        control: 'a-checkbox-group',
        props: {
          options: [
            { label: '邮件', value: 'email' },
            { label: '短信', value: 'sms' },
            { label: '系统消息', value: 'system' }
          ]
        },
        event: {
          visible: (val: any, formValue: any) => {
            return formValue.advanced?.notify?.enable === true
          }
        }
      },
      // 流程通知
      'notice.approve': {
        title: '审批通知',
        control: 'a-textarea',
        props: {
          placeholder: '审批通知内容',
          rows: 3
        },
        event: {
          visible: (val: any, formValue: any) => {
            return ['oa-initiate', 'oa-archive'].indexOf(formValue.shape) === -1
          }
        }
      },
      'notice.complete': {
        title: '完成通知',
        control: 'a-textarea',
        props: {
          placeholder: '流程完成通知内容',
          rows: 3
        }
      }
    }
  })
})

/**
 * 注册节点操作
 */
registerOpts({
  name: 'custom',                          //操作名称，和节点标识保持一致
  title: '自定义节点',                      //操作标题
  icon: 'AndroidOutlined',                 //操作图标
  color: '#1890ff',                        //图标颜色
  // click:()=>{                           //点击事件，默认：添加节点，覆盖后仅触发点击事件
  //   alert(22)
  // }
})

// 注册OA审批节点操作
const oaNodeColors: Record<string, string> = {
  'oa-initiate': '#1890ff',
  'oa-department': '#52c41a',
  'oa-leader': '#722ed1',
  'oa-general-manager': '#fa8c16',
  'oa-finance': '#faad14',
  'oa-archive': '#8c8c8c'
}

oaNodeTypes.forEach(type => {
  registerOpts({
    name: type.shape,
    title: type.title,
    icon: type.icon,
    color: oaNodeColors[type.shape] || '#1890ff'
  })
})

/**
 * 注册工具栏
 */
const toolbar = ref<any>([
  { name: 'end', index: 20 },
  {
    widget: 'AndroidOutlined',            //工具栏图标
    name: 'custom',                       //操作名称，和节点标识保持一致
    title: '自定义节点',                   //操作标题
    location: 'left',                     //工具栏位置，left-左侧，right-右侧
    props: {                              //工具栏图标属性
      style: {
        color: '#1890ff',
      }
    },
  },
  // OA审批流程工具栏
  {
    widget: 'a-divider',
    location: 'left',
    props: {
      type: 'vertical',
    }
  },
  ...oaNodeTypes.map(type => ({
    widget: type.icon,
    name: type.shape,
    title: type.title,
    location: 'left',
    props: {
      style: {
        color: oaNodeColors[type.shape] || '#1890ff',
      }
    }
  }))
])

/**
 * 编辑器对象
 * 方法介绍：
 * toJSON:          获取流程图数据
 * fromJSON:        加载流程图数据
 * getNodes:        获取所有节点
 * setActiveNode:   设置当前活动节点
 * onActiveNode:    监听当前活动节点变化
 * onActiveRoute:   监听当前活动路由变化
 * on:              监听事件(event:string,callback)
 * trigger:         触发事件(event:string,data:any)
 */
const editorObj = ref()
/**
 * 流程图表数据
 */
const flowChart = ref<UFDefine>(flowJsonData)
onMounted(() => {



})

</script>
<style lang="less" scoped>
.unione-flow-editor {
  height: 100%;
  overflow: hidden;
}

:deep(.unione-flow-node-opts) {
  width: 140px;
}
</style>