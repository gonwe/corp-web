<script lang="ts">
	import { onMount } from 'svelte';
	import { config } from '@/generated/config';
	import type { NewsItem } from '@/generated/config';

	export let params: { id: number };

	const news: NewsItem | undefined = config.news.items.find(item => item.id === Number(params?.id));

	onMount(() => {
		window.scrollTo(0, 0);
	});
</script>

<section class="page-hero">
	<div class="container text-center">
		<a href="#/news" class="back-link">← 返回新闻列表</a>
	</div>
</section>

<section class="section">
	<div class="container article">
		{#if news}
			<h1 class="article-title">{news.title}</h1>
			<div class="article-meta text-muted">
				<span>发布于 {news.date}</span>
			</div>
			<div class="article-content">
				{#each news.content.split('\n') as para}
					{#if para.trim()}
						<p>{para.trim()}</p>
					{/if}
				{/each}
			</div>
			<div class="article-footer">
				<a href="#/news" class="btn btn-outline">← 返回新闻列表</a>
			</div>
		{:else}
			<div class="text-center">
				<p class="text-secondary">文章不存在</p>
				<a href="#/news" class="btn btn-primary mt-4">返回新闻列表</a>
			</div>
		{/if}
	</div>
</section>

<style scoped>
	.page-hero {
		background: linear-gradient(180deg, var(--bg-soft), var(--bg));
		padding: var(--space-6) 0;
	}

	.back-link {
		color: var(--text-secondary);
		font-size: 0.9rem;
	}

	.back-link:hover {
		color: var(--primary);
	}

	.article {
		max-width: 800px;
	}

	.article-title {
		font-size: 2rem;
		margin-bottom: var(--space-3);
	}

	.article-meta {
		font-size: 0.9rem;
		margin-bottom: var(--space-6);
		padding-bottom: var(--space-5);
		border-bottom: 1px solid var(--border);
	}

	.article-content {
		line-height: 2;
		color: var(--text);
	}

	.article-content p {
		margin-bottom: var(--space-4);
	}

	.article-footer {
		margin-top: var(--space-7);
		padding-top: var(--space-5);
		border-top: 1px solid var(--border);
	}
</style>
