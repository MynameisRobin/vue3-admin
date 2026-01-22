// 最简代码，也就是这些字段必须有
export default {
  path: "/fighting",
  component: () => import("@/views/fighting/index.vue"),
  meta: {
    title: "加油",
    icon: "ep:menu",
    // showParent: true,
    rank: 1
  },
  // children: [
  //   {
  //     path: "/fighting/index",
  //     name: "Fighting2",
  //     component: () => import("@/views/fighting/index.vue"),
  //     meta: {
  //       title: "加油",
  //       showParent: true
  //     }
  //   }
  // ]
};
