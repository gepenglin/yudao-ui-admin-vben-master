import type { RouteRecordRaw } from 'vue-router';

import { BasicLayout } from '#/layouts';

const routes: RouteRecordRaw[] = [
  {
    component: BasicLayout,
    meta: {
      icon: 'ant-design:fund-projection-screen-outlined',
      order: 1000,
      title: '可视化',
    },
    name: 'Visualization',
    path: '/visualization',
    children: [
      {
        name: 'VisualizationBigScreenLink',
        path: '/big-screen',
        component: () => import('#/views/visualization/big-screen/index.vue'),
        meta: {
          icon: 'ant-design:desktop-outlined',
          title: '可视化大屏',
          openInNewWindow: true,
        },
      },
    ],
  },
];

export const externalRoutes: RouteRecordRaw[] = [
  {
    component: () => import('#/views/visualization/big-screen/index.vue'),
    meta: {
      hideInMenu: true,
      title: '可视化大屏展示',
      noBasicLayout: true,
    },
    name: 'VisualizationBigScreen',
    path: '/big-screen',
  },
];

export default routes;
