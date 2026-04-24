import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Element Plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/base.css'

// Ant Design Vue
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'

const app = createApp(App)

// 配置 Element Plus
app.use(ElementPlus)

// 配置 Ant Design Vue
app.config.globalProperties.$uiLibrary = 'antd'
app.use(Antd)

app.mount('#app')