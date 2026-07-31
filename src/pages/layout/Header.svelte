<script lang="ts">
	import { client } from '@/utils/global';
	import { config } from '@/generated/config';

	let scrolled = false;

	function onScroll() {
		scrolled = window.scrollY > 8;
	}

	// 初始化滚动状态
	if (typeof window !== 'undefined') {
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
	}
</script>

<svelte:window on:scroll={onScroll} />

<header class:scrolled={scrolled}>
	<div class="container nav-inner">
		<a href="#/" class="logo">
			<img src={config.site.logo} alt="Logo" />
			<span class="logo-text">{config.company.name}</span>
		</a>

		<nav class="nav-links">
			<a href="#/" class={client.location.value.location === '/' ? 'active' : ''}>首页</a>
			<a href="#/partner" class={client.location.value.location === '/partner' ? 'active' : ''}>合作案例</a>
			<a href="#/news" class={client.location.value.location.includes('news') ? 'active' : ''}>新闻动态</a>
			<a href="#/about-us" class={client.location.value.location === '/about-us' ? 'active' : ''}>关于我们</a>
			<a href="#/contact" class={client.location.value.location === '/contact' ? 'active' : ''}>联系我们</a>
		</nav>

		<a href="#/contact" class="btn btn-primary nav-cta">获取方案</a>
	</div>
</header>

<style scoped>
	header {
		position: sticky;
		top: 0;
		z-index: 100;
		background: rgba(255, 255, 255, 0.85);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid transparent;
		transition: all 0.25s;
	}

	header.scrolled {
		border-bottom-color: var(--border);
		box-shadow: var(--shadow-sm);
	}

	.nav-inner {
		height: 64px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-5);
	}

	.logo {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		text-decoration: none;
	}

	.logo img {
		height: 32px;
		width: auto;
	}

	.logo-text {
		font-weight: 700;
		font-size: 1.1rem;
		color: var(--text);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: var(--space-6);
	}

	.nav-links a {
		color: var(--text-secondary);
		font-weight: 500;
		font-size: 0.95rem;
		position: relative;
		padding: 4px 0;
	}

	.nav-links a:hover {
		color: var(--text);
	}

	.nav-links a.active {
		color: var(--primary);
	}

	.nav-links a.active::after {
		content: '';
		position: absolute;
		bottom: -2px;
		left: 0;
		right: 0;
		height: 2px;
		border-radius: 2px;
		background: var(--primary);
	}

	.nav-cta {
		padding: 8px 20px;
		font-size: 0.9rem;
	}

	@media (max-width: 768px) {
		.nav-links {
			gap: var(--space-4);
		}
		.nav-cta {
			display: none;
		}
		.logo-text {
			display: none;
		}
	}
</style>
