<template>
  <div class="unione-flow-editor">

    <UFEditor ref="ufEditor" :value="ufmValue" :toolbar="toolbar" model="edit">
      <template #flow="{ data }">
        {{ data }}
        <unione-form :form="flowFormDef" ref="flowFormRef"></unione-form>
      </template>
      <template #node="{ data }">
        {{ data }}
      </template>
      <template #edge="{ data }">
        {{ data }}
      </template>
    </UFEditor>

  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Graph } from '@antv/x6'
import { UFEditor, registerNode, registerOpts } from 'unione-flow-vue'
import Custome from './node.vue'
import type { UFDefine, UFToolItem } from 'unione-flow-vue/dist/typing'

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
const ufmValue = ref<UFDefine>({
  setting: {},
  nodes: [{
    id: 'group1',
    types: 'group',
    attr: {
      position: {
        x: 10,
        y: 70,
      },
      size: {
        width: 240,
        height: 500,
      }
    },
    data: {
      title: "泳道1"
    }
  }, {
    id: 'start',
    types: 'start',
    attr: {
      parent: 'group1',
      position: {
        x: 100,
        y: 200,
      },
    },
    data: {
      title: '开始',
    }
  }, {
    types: 'end',
    attr: {
      position: {
        x: 210,
        y: 100,
      },
    },
    data: {
      title: '结束',
    }
  }, {
    id: 'task',
    types: 'task',
    attr: {
      position: {
        x: 320,
        y: 100,
      },
    },
    data: {
      title: '审批节点',
      status: 'running',
    }
  }, {
    types: 'service',
    attr: {
      position: {
        x: 530,
        y: 100,
      },
    },
    data: {
      title: '服务节点',
      status: 'complete',
    }
  }, {
    types: 'subflow',
    attr: {
      position: {
        x: 740,
        y: 100,
      },
    },
    data: {
      title: '子流程',
      status: 'error',
    }
  }, {
    types: 'trigger',
    attr: {
      position: {
        x: 950,
        y: 100,
      },
    },
    data: {
      title: '触发节点',
    }
  }],
  routes: [{
    attr: {
      source: {
        cell: 'start',
        port: 'right',
      },
      target: {
        cell: 'task',
        port: 'left',
      },
    },
    data: {
      status: 'running',//running,complete,error
    },
  }],
})


const flowFormRef = ref<any>(null)
const flowFormDef = ref({
  fields: [{
    name: 'title',
    title: '实例标题',
    value: '{发起用户名}的{流程名称}',
    props: {
      help: '支持变量：{发起用户名}、{流程名称}、{发起用户机构}、{发起时间},{流程变量.标题}'
    }
  }, {
    name: 'options',
    title: '流程设置',
    control: 'unione-check-box',
    props: {
      layout: 'vertical',
      options: [
        {
          label: '启用签名',
          value: 'sign'
        },
        {
          label: '允许评论',
          value: 'comment'
        },
        {
          label: '自动签收',
          value: 'receipt',
          help: '自动签收后，审批节点候选人查看流程是自动签收'
        }, {
          label: '启用流转',
          value: 'transfer',
          help: '启用流转后，审批节点拒绝，流程依然会流转到下一个节点，直至流程结束'
        }, {
          label: '启用催办',
          value: 'reminder'
        }
      ]
    }
  }, {
    title: '流程撤回规则',
    name: 'undoRule',
    control: 'unione-radio-box',
    props: {
      layout: 'vertical',
      options: [
        {
          label: '不允许撤回',
          value: '0'
        },
        {
          label: '允许发起节点撤回',
          value: '1'
        },
        {
          label: '允许所有节点撤回',
          value: '2'
        }
      ]
    }
  }, {
    title: '自动审批规则',
    name: 'autoApprove',
    control: 'unione-radio-box',
    props: {
      layout: 'vertical',
      options: [
        {
          label: '关闭自动审批',
          value: '0'
        },
        {
          label: '相邻节点审批人重复',
          value: '1'
        }, {
          label: '审批人审批过该流程',
          value: '2',
          help: '审批人审批过该流程并且是同意，后续审批节点会自动审批通过'
        },
        {
          label: '发起人与审批人重复',
          value: '3',
          help: '发起人与审批人重复，后续审批节点会自动审批通过'
        }
      ]
    }
  }, {
    title: '流程归档设置',
    name: 'archiveEnable',
    control: 'unione-radio-box',
    props: {
      layout: 'vertical',
      options: [
        {
          label: '不允许归档',
          value: '0'
        },
        {
          label: '允许归档',
          value: '1'
        }
      ]
    }
  }, {
    title: '归档查看权限',
    name: 'archiveView',
    control: 'unione-radio-box',
    props: {
      help: '归档后在文档中心查看(批量审批操作不支持自动归档)',
      layout: 'vertical',
      options: [
        {
          label: '当前流程所有人',
          value: '1'
        },
        {
          label: '仅发起人',
          value: '2'
        }, {
          label: '最后审批人',
          value: '3'
        }
      ]
    },
    event: {
      visible: (val: any, formValue: any) => {
        return formValue.archiveEnable === '1'
      }
    }
  }],
  setting: {
    showColumn: 1,
    labelWidth: 6,
    labelAlign: 'top',
  }
})



onMounted(() => {

  flowFormRef.value.setValue(ufmValue.value.setting)

})

</script>
<style lang="less" scoped>
.unione-flow-editor {
  height: 100%;
  overflow: hidden;


  :deep(.unione-flow-props) {
    .ant-form-item-label {
      font-weight: bold;
      position: relative;
    }

    .ant-form-show-help {
      font-size: 12px;
    }

    .ant-form-item-label::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 10px;
      background-color: #1890ff;
      margin-right: 4px;
    }
  }

}
</style>