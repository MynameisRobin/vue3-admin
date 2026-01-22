import { $t } from "@/plugins/i18n";
import { demo } from "@/router/enums";

export default {
  path: "/demo",
  redirect: "/demo/demoPage",
  meta: {
    icon: "informationLine",
    title: "测试",
    // showLink: false,
    rank: demo
  },
  children: [
    {
      path: "/demo/demoPage",
      name: "demoPage",
      component: () => import("@/views/demo/demoPage.vue"),
      meta: {
        title: "测试页",
        showParent: true
      }
    }
  ]
} satisfies RouteConfigsTable;
