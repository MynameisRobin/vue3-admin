import { $t } from "@/plugins/i18n";
import { demo } from "@/router/enums";

export default {
  path: "/system",
  redirect: "/system/operator",
  meta: {
    icon: "ep:menu",
    title: "系统管理",
    // showLink: false,
    rank: 14
  },
  children: [
    {
      path: "/system/operator",
      name: "operator",
      component: () => import("@/views/system/operator/operator.vue"),
      meta: {
        title: "操作员管理",
        showParent: true,
      }
    }
  ]
} satisfies RouteConfigsTable;
