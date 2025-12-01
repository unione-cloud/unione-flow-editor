<template>
  <div class="demo">
    
    <UFEditor ref="ufEditor" :value="ufmValue" :toolbar="toolbar" model="edit"></UFEditor>

  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Graph } from '@antv/x6'
import {UFEditor,registerNode,registerOpts} from 'unione-flow-vue'
import {UFDefine,UFToolItem} from 'unione-flow-vue/type'
import Custome from './node.vue'

defineOptions({
  name: 'DemoIndex',
})

registerNode({
  shape:'custom',
  component:Custome,
  icon: 'AndroidOutlined',
  width: 200,
  height: 90,
  data:{
    title:'自定义节点',
    info:'发起人'
  },
})

registerOpts({
  name:'custom',
  title:'自定义节点',
  icon: 'AndroidOutlined',
  color:'#1890ff',
  // click:()=>{
  //   alert(22)
  // }
})

const toolbar=ref<UFToolItem[]>([
  {
    widget:'AndroidOutlined',
    name:'custom',
    title:'自定义节点',
    location:'left',
    props:{
    style:{
      color:'#1890ff',
    }
  },
  }
])

const ufEditor = ref()
const ufmValue = ref<UFDefine>({
  nodes:[{
    id:'group1',
    types: 'group',
    attr:{
      position:{
        x: 10,
        y: 70,
      },
      size:{
        width: 240,
        height: 500,
      }
    },
    data:{
      title: "泳道1"
    }
  },{
    id:'start',
    types: 'start',
    attr:{
      parent:'group1',
      position:{
        x: 100,
        y: 200,
      },
    },
    data:{
      title:'开始',
    }
  },{
    types: 'end',
    attr:{
      position:{
        x: 210,
        y: 100,
      },
    },
    data:{
      title:'结束',
    }
  },{
    id:'task',
    types: 'task',
    attr:{
      position:{
        x: 320,
        y: 100,
      },
    },
    data:{
      title:'审批节点',
      status:'running',
    }
  },{
    types: 'service',
    attr:{
      position:{
        x: 530,
        y: 100,
      },
    },
    data:{
      title:'服务节点',
      status:'complete',
    }
  },{
    types: 'subflow',
    attr:{
      position:{
        x: 740,
        y: 100,
      },
    },
    data:{
      title:'子流程',
      status:'error',
    }
  },{
    types: 'trigger',
    attr:{
      position:{
        x: 950,
        y: 100,
      },
    },
    data:{
      title:'触发节点',
    }
  }],
  routes:[{
    attr:{
      source: {
        cell: 'start',
        port: 'right',
      },
      target: {
        cell: 'task',
        port: 'left',
      },
    },
    data:{
      status:'running',//running,complete,error
    },
  }],
})


onMounted(()=>{
 
})

</script>
<style lang="less" scoped>
.demo {
  height: 100%;
  overflow: auto;
}
</style>