
//常量路由
export const constantRouters = [
  {
    path: '/login',
    component: () => import('@/pages/login/index.vue'),
    name: 'login',
    meta:
    {
      title: '登录',//菜单标题
      hidden: true//是否隐藏菜单标题
    },

  },

  {
    path: '/screen',
    component: () => import('@/pages/screen/index.vue'),
    name: 'screen',
    meta:
    {
      icon: 'Platform',
      title: '数据大屏',//菜单标题
      hidden: false//是否影藏菜单标题
    },
  },
  {
    path: '/',
    component: () => import('@/pages/layout/index.vue'),
    name: 'layout',
    meta:
    {
      title: 'layout',//菜单标题
      hidden: true
    },
    redirect: '/layout/home',
    children: [
      {
        path: '/layout/home',//配置完整路径用于menu组件router跳转
        component: () => import('@/pages/layout/home/index.vue'),
        name: 'home',
        meta:
        {
          icon: 'House',
          title: '首页',//菜单标题
          hidden: false
        },
      },
    ]
  },

  {
    path: '/404',
    component: () => import('@/pages/404/index.vue'),
    name: '404',
    meta:
    {
      title: '404',//菜单标题
      hidden: true
    },
  },



]
//异步路由
export const asyncRouters = [
  //权限管理路由配置
  {
    path: '/acl',
    component: () => import('@/pages/layout/index.vue'),
    name: 'Acl',
    meta:
    {
      icon: 'Histogram',
      title: '权限管理',//菜单标题
      hidden: false
    },
    children: [
      {
        path: '/acl/user',
        component: () => import('@/pages/acl/user/index.vue'),
        name: 'User',
        meta:
        {
          icon: 'Histogram',
          title: '用户管理',//菜单标题
          hidden: false
        },
      },
      {
        path: '/acl/role',
        component: () => import('@/pages/acl/role/index.vue'),
        name: 'Role',
        meta:
        {
          icon: 'DataLine',
          title: '角色管理',//菜单标题
          hidden: false
        },
      },
      {
        path: '/acl/permission',
        component: () => import('@/pages/acl/permission/index.vue'),
        name: 'Permission',
        meta:
        {
          icon: 'TrendCharts',
          title: '菜单管理',//菜单标题
          hidden: false
        },
      },
    ]
  },
  //商品管理路由配置
  {
    path: '/product',
    component: () => import('@/pages/layout/index.vue'),
    name: 'Product',
    meta:
    {
      icon: 'Grid',
      title: '商品管理',//菜单标题
      hidden: false
    },
    children: [

      {
        path: '/product/trademark',
        component: () => import('@/pages/product/trademark/index.vue'),
        name: 'Trademark',
        meta:
        {
          icon: 'Headset',
          title: '品牌管理',//菜单标题
          hidden: false
        },
      },
      {
        path: '/product/attr',
        component: () => import('@/pages/product/attr/index.vue'),
        name: 'Attr',
        meta:
        {
          icon: 'Monitor',
          title: '属性管理',//菜单标题
          hidden: false
        },
      },
      {
        path: '/product/sku',
        component: () => import('@/pages/product/sku/index.vue'),
        name: 'Sku',
        meta:
        {
          icon: 'Handbag',
          title: 'SKU管理',//菜单标题
          hidden: false
        },
      },
      {
        path: '/product/spu',
        component: () => import('@/pages/product/spu/index.vue'),
        name: 'Spu',
        meta:
        {
          icon: 'ShoppingCart',
          title: 'SPU管理',//菜单标题
          hidden: false
        },
      },
    ]
  },
]
//任意路由
export const anyRouters = {
  path: '/:pathMatch(.*)*',
  redirect: '/404',
  name: 'Any',
  meta:
  {
    title: 'any',//菜单标题
    hidden: true
  },
}

