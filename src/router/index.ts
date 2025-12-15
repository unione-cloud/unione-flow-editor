import { createRouter, createWebHistory } from 'vue-router'
import type { MenuItem } from '../stores/typing'
import { useAdminStore } from '@/stores/admin'

export const local: Array<MenuItem> = [
  {
    id: 'home',
    title: '首页',
    path: '/home',
    component: () => import('@/views/home.vue')
  },
  {
    id: 'flow',
    title: '流程设计',
    path: '/flow',
    meta: {
      icon: 'PartitionOutlined'
    },
    component: () => import('@/views/flow/editor.vue')
  },
  {
    id: 'oa',
    title: 'OA审批',
    path: '/oa',
    meta: {
      icon: 'PartitionOutlined'
    },
    component: () => import('@/views/flow/oa.vue')
  }
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'root',
      redirect: '/home',
      component: () => import('@/layouts/basicLayout.vue'),
      children: [
        {
          path: '/home',
          name: 'home',
          component: () => import('@/views/home.vue')
        },
        {
          path: '/ucenter',
          name: 'ucenter',
          component: () => import('@/views/portal/ucenter/index.vue')
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/login.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/error/404.vue')
    }
  ]
})

//路由守卫
const whiteRouteName: Array<string> = ['NotFound', 'login', 'flow', 'home', 'oa']
router.beforeEach((to, from, next) => {
  // ...
  // 返回 false 以取消导航
  console.log('from', from)
  console.log('to', to)

  // 白名单，直接放行
  if (to.name && whiteRouteName.includes(to.name.toString())) {
    next()
  }

  const admin = useAdminStore()
  if (!admin.isLogin()) {
    next({ path: '/login' })
  }
  admin.initRoute(to).then(() => {
    next()
  })
})

export default router
