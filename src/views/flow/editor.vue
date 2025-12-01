<template>
  <div class="unione-flow-editor">

    <UFEditor ref="ufEditor" :value="ufmValue" :toolbar="toolbar" model="edit" @active:change="handleActiveChange">
      <template #flow>
        <unione-form :form="flowFormDef" ref="flowFormRef"></unione-form>
      </template>
      <template #node>
        <unione-form :form="nodeFormDef" ref="nodeFormRef" style="padding-top:0;"></unione-form>
      </template>
      <template #edge>
        <unione-form :form="edgeFormDef" ref="edgeFormRef"></unione-form>
      </template>
    </UFEditor>

  </div>
</template>
<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'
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
          label: '关闭',
          value: '0'
        },
        {
          label: '开启',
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

const nodeFormRef = ref<any>(null)
const nodeFormDef = ref({
  widgets: [{
    widget: 'unione-tabs',
    props: {
      size: 'small'
    },
    widgets: [{
      title: '基本信息',
      widgets: [{
        name: 'formType',
        title: '表单类型',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        value: 'dynamic',
        props: {
          options: [
            {
              label: '动态表单',
              value: 'dynamic'
            },
            {
              label: '自定义表单',
              value: 'custom'
            }
          ]
        }
      }, {
        name: 'formDefid',
        title: '关联表单',
        widget: 'unione-form-item',
        control: 'unione-select-box',
        props: {
          help: '请选择动态表单，若为空则使用流程前置节点绑定的表单'
        },
        event: {
          visible: (val: any, formValue: any) => {
            return formValue.formType === 'dynamic'
          }
        }
      }, {
        name: 'formUrl',
        title: '自定义表单URL',
        widget: 'unione-form-item',
        props: {
          help: '请输入自定义表单的URL,通过url参数获取流程sn(fsn)，实例id(fid)，业务id(bid)等参数，若为空则使用流程前置节点绑定的表单'
        },
        event: {
          visible: (val: any, formValue: any) => {
            return formValue.formType === 'custom'
          }
        }
      }, {
        title: '审批设置',
        name: 'approveHandler',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        props: {
          options: [{
            label: '指定成员',
            value: 'specify'
          }, {
            label: '发起者本人',
            value: 'starter'
          }, {
            label: '上级责任人',
            value: 'superior'
          }, {
            label: '表单变量',
            value: 'formVar'
          }, {
            label: '流程环节',
            value: 'flowNode'
          }, {
            label: '数据接口',
            value: 'dataApi'
          }, {
            label: '逐级审批',
            value: 'chain',
          }]
        }
      }, {
        title: '审批方式',
        name: 'approveType',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        props: {
          layout: 'vertical',
          options: [{
            label: '或签',
            value: 'one',
            help: '或签，当前审批节点所有候选人中任意一个审批通过即可'
          }, {
            label: '会签',
            value: 'all',
            help: '会签，当前审批节点所有候选人都需要审批通过（无序）'
          }, {
            label: '依次审批',
            value: 'queue',
            help: '依次审批，当前审批节点所有候选人依次审批，直到所有候选人都审批完成'
          }]
        }
      }, {
        title: '会签规则',
        name: 'approveAllRule',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        props: {
          layout: 'vertical',
          options: [{
            label: '按人数',
            value: 'one'
          }, {
            label: '按比例',
            value: 'all'
          }]
        },
        event: {
          visible: (val: any, formValue: any) => {
            return formValue.approveType === 'all'
          }
        }
      }, {
        title: '计算方式',
        name: 'approveAllExec',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        props: {
          options: [{
            label: '实时计算',
            value: 'realTime',
            help: '实时计算，会签审批时，会根据当前审批节点所有候选人的审批状态实时计算是否通过'
          }, {
            label: '延后计算',
            value: 'delay',
            help: '延后计算，会签审批时，会根据当前审批节点所有候选人的审批状态，在所有候选人都审批完成后，再根据会签规则计算是否通过'
          }]
        },
        event: {
          visible: (val: any, formValue: any) => {
            return formValue.approveType === 'all'
          }
        }
      }, {
        title: '自动审批',
        name: 'approveAuto',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        props: {
          layout: 'vertical',
          options: [{
            label: '开启',
            value: '1'
          }, {
            label: '关闭',
            value: '0'
          }]
        }
      }, {
        title: '审批意见',
        name: 'approveOpinion',
        widget: 'unione-form-item',
        control: 'unione-check-box',
        props: {
          layout: 'vertical',
          options: [{
            label: '启用签名',
            value: 'sign'
          }, {
            label: '启用附件',
            value: 'attach'
          }, {
            label: '启用扩展字段',
            value: 'extend'
          }]
        }
      }, {
        name: 'approveExtend',
        widget: 'unione-form-item',
        control: 'unione-select-box',
        props: {
          placeholder: '请选择扩展字段',
          options: []
        },
        event: {
          visible: (val: any, formValue: any) => {
            return !!(formValue.approveOpinion && formValue.approveOpinion.includes('extend'))
          }
        }
      }, {
        title: '抄送设置',
        name: 'copyOption'
      }]
    }, {
      title: '高级设置',
      widgets: [{
        title: '操作设置',
        name: 'opts',
        widget: 'unione-form-item',
        control: 'unione-btn-manage',
        value: [{
          name: 'agree',
          enable: true,
          title: '同意',
          label: '同意'
        }, {
          name: 'reject',
          enable: true,
          title: '拒绝',
          label: '拒绝'
        }, {
          name: 'back',
          enable: true,
          title: '退回',
          label: '退回'
        }, {
          name: 'addSign',
          enable: true,
          title: '加签',
          label: '加签'
        }, {
          name: 'transfer',
          enable: true,
          title: '转审',
          label: '转审'
        }, {
          name: 'assist',
          enable: true,
          title: '协办',
          label: '协办'
        }, {
          name: 'save',
          enable: true,
          title: '暂存',
          label: '暂存'
        }],
        props: {
          preset: ['save', 'back', 'addSign', 'transfer', 'assist', 'agree', 'reject'],
          uncheckable: [],
        }
      }, {
        title: '分流规则',
        name: 'routerType',
        widget: 'unione-form-item',
        control: 'unione-radio-box',
        value: 'all',
        props: {
          layout: 'vertical',
          options: [{
            label: '根据条件多分支流转(包容网关)',
            value: 'multi'
          }, {
            label: '根据条件单分支流转(排他网关)',
            value: 'single'
          }, {
            label: '所有分支都流转(并行网关)',
            value: 'all'
          }, {
            label: '由用户选择一条分支流转(选择网关)',
            value: 'user'
          }]
        }
      }, {
        title: '节点参数',
        name: 'nodeParams',
        widget: 'unione-form-item',
        props: {
          placeholder: '请输入节点参数'
        }
      }, {
        title: '参数设置',
        name: 'paramSettings',
        widget: 'unione-form-item',
        props: {
          placeholder: '请输入参数设置'
        }
      }]
    }, {
      title: '事件设置',
      widgets: [{
        title: '同意事件',
        name: 'event.agree',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '拒绝事件',
        name: 'event.reject',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '退回事件',
        name: 'event.back',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '撤回事件',
        name: 'event.withdraw',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }]
    }, {
      title: '流程通知',
      widgets: [{
        title: '提醒',
        name: 'notify.remind',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '同意',
        name: 'notify.agree',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '拒绝',
        name: 'notify.reject',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '退回',
        name: 'notify.back',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '抄送',
        name: 'notify.copy',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '超时',
        name: 'notify.timeout',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      },]
    }, {
      title: '超时设置',
      widgets: [{
        title: '限时设置',
        name: 'timeout.limit',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }, {
        title: '超时设置',
        name: 'timeout.setting',
        widget: 'unione-form-item',
        control: 'unione-switch-box',
        props: {
          checkedChildren: '开启',
          unCheckedChildren: '关闭'
        }
      }]
    }]
  }],
  setting: {
    showColumn: 1,
    labelWidth: 6,
    labelAlign: 'top',
  }
})

const edgeFormRef = ref<any>(null)
const edgeFormDef = ref({
  fields: [{
    name: 'runExpress',
    title: '执行条件',
    value: '',
  }, {
    name: 'ignorExpress',
    title: '忽略条件',
    value: '',
  }],
  setting: {
    showColumn: 1,
    labelWidth: 6,
    labelAlign: 'top',
  }
})

function handleActiveChange(activeObj: any) {
  if (activeObj?.edge) {
    nextTick(() => {
      edgeFormRef.value.setValue(activeObj.edge.data)
    })
  }
  if (activeObj?.node) {
    nextTick(() => {
      nodeFormRef.value.setValue(activeObj.node.data)
    })
  }
}



onMounted(() => {

  // 流程设置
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

    .ant-tabs-nav {
      margin-bottom: 5px;

      .ant-tabs-tab {
        margin-left: 0;
        margin-right: 15px;
      }
    }

  }

}
</style>