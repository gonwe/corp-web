<script lang="ts">
	import { config } from '@/generated/config';
	import type { NewsItem } from '@/generated/config';

	const newsList: NewsItem[] = config.news.items;
</script>

<section class="page-hero">
	<div class="container text-center">
		<span class="badge badge-soft mb-3">新闻列表</span>
		<h1 class="page-title">新闻列表</h1>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="list">
			{#each newsList as news}
				<a href={`#/news/list/${news.id}`} class="list-item">
					<div class="list-date text-muted">{news.date}</div>
					<div class="list-body">
						<h3 class="list-title">{news.title}</h3>
						<p class="list-summary text-secondary">{news.summary}</p>
					</div>
					<span class="list-arrow text-primary">→</span>
				</a>
			{/each}
		</div>
	</div>
</section>

<style scoped>
	.page-hero {
		background: linear-gradient(180deg, var(--bg-soft), var(--bg));
		padding: var(--space-8) 0 var(--space-6);
	}

	.page-title {
		font-size: 2.4rem;
	}

	.list {
		display: flex;
		flex-direction: column;
	}

	.list-item {
		display: flex;
		align-items: center;
		gap: var(--space-5);
		padding: var(--space-5) 0;
		border-bottom: 1px solid var(--border);
		text-decoration: none;
		color: inherit;
		transition: all 0.2s;
	}

	.list-item:hover {
		padding-left: var(--space-3);
	}

	.list-item:hover .list-title {
		color: var(--primary);
	}

	.list-date {
		font-size: 0.9rem;
		min-width: 100px;
		flex-shrink: 0;
	}

	.list-body {
		flex: 1;
		min-width: 0;
	}

	.list-title {
		font-size: 1.1rem;
		margin-bottom: var(--space-1);
	}

	.list-summary {
		font-size: 0.9rem;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.list-arrow {
		font-size: 1.2rem;
		flex-shrink: 0;
	}

	@media (max-width: 768px) {
		.list-item {
			flex-wrap: wrap;
			gap: var(--space-3);
		}
	}
</style>
