// vite.config.ts

import vue from '@vitejs/plugin-vue'
import { viteMockServe } from 'vite-plugin-mock'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import { loadEnv, defineConfig } from 'vite'
import path from 'path'
export default defineConfig(({ mode }) => {
  return {

    plugins: [vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
      symbolId: 'icon-[dir]-[name]',
    }),
    viteMockServe({
      // default
      mockPath: 'mock',
      enable: true,
    }),
    ],

    resolve: {
      alias: {
        "@": path.resolve("./src") // 相对路径别名配置，使用 @ 代替 src
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 配置全局公共样式
          additionalData: '@import "@/styles/variable.scss";',
        },
      },
    },
    //配置代理
    server: {
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:10086',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        },
      }
    }

  }
})