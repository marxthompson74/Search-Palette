import { createRouter, createWebHistory } from "vue-router";

import Home from "../pages/Home.vue";
import Reports from "../pages/Reports.vue";
import Settings from "../pages/Settings.vue";


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "home", component: Home },
    { path: "/reports", name: "reports", component: Reports },
    { path: "/settings", name: "settings", component: Settings }
  ],
});

export default router;
