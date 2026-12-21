import adapter from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig } from "vite";

// 모든 페이지를 미리 렌더링해서 build/ 에 HTML·CSS 정적 파일로 내보내요.
export default defineConfig({
	plugins: [sveltekit({ adapter: adapter() })],
});
