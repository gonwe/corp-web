import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { join } from "path"

// https://vitejs.dev/config/
export default defineConfig({
	base: '',
	plugins: [svelte(
		{
			onwarn(warning, defaultHandler) {
				// 关闭Svelte编译器的警报
				if (warning.code === 'a11y-distracting-elements') return;
				// 处理warning的方法 这里不处理
				// defaultHandler(warning);
			}
		}
	)],
	resolve: {
		alias: {  // 这里就是需要配置resolve里的别名
			"@": join(__dirname, "src"), // path记得引入
			// 'vue': 'vue/dist/vue.esm-bundler.js' // 定义vue的别名，如果使用其他的插件，可能会用到别名
		},
	},
	server: {
		port: 5000
	},
	build: {

		sourcemap: false,
		reportCompressedSize: false,
		rollupOptions: {
			output: {
				manualChunks(id) {
					if (id.includes('node_modules')) {
						return 'vendor';
					}
				}
			}
		}
	}
})
