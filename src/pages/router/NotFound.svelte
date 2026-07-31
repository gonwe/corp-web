<script lang="ts">
	import { link } from 'svelte-spa-router';
</script>

<div class="notfound">
	<div class="container text-center">
		<div class="code">404</div>
		<h2>页面不存在</h2>
		<p class="text-secondary">你访问的页面可能已被移除或链接有误</p>
		<a use:link class="btn btn-primary mt-4" href="/">返回首页</a>
	</div>
</div>

<style scoped>
	.notfound {
		min-height: 60vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-8) 0;
	}

	.code {
		font-size: 6rem;
		font-weight: 900;
		line-height: 1;
		background: linear-gradient(135deg, var(--primary), var(--accent));
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
		margin-bottom: var(--space-4);
	}

	.notfound h2 {
		font-size: 1.6rem;
		margin-bottom: var(--space-3);
	}
</style>
