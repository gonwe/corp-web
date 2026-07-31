<script lang="ts">
	import { config } from '@/generated/config';
	import type { NewsItem } from '@/generated/config';

	const newsList: NewsItem[] = config.news.items;
</script>

<section class="page-hero">
	<div class="container text-center">
		<span class="badge badge-soft mb-3">新闻动态</span>
		<h1 class="page-title">新闻动态</h1>
		<p class="section-subtitle mx-auto">{config.news.intro}</p>
	</div>
</section>

<section class="section">
	<div class="container">
		<div class="grid grid-2">
			{#each newsList as news}
				<a href={`#/news/list/${news.id}`} class="card news-card">
					<div class="news-date">
						<span class="news-day">{news.date.slice(8, 10)}</span>
						<span class="news-month">{news.date.slice(0, 7)}</span>
					</div>
					<div class="news-body">
						<h3 class="news-title">{news.title}</h3>
						<p class="news-summary text-secondary">{news.summary}</p>
						<span class="news-more text-primary">阅读全文 →</span>
					</div>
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
		margin-bottom: var(--space-3);
	}

	.news-card {
		display: flex;
		gap: var(--space-5);
		text-decoration: none;
		color: inherit;
	}

	.news-card:hover {
		transform: translateY(-4px);
		box-shadow: var(--shadow-lg);
	}

	.news-date {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-width: 64px;
		height: 64px;
		border-radius: var(--radius);
		background: rgba(79, 70, 229, 0.08);
		flex-shrink: 0;
	}

	.news-day {
		font-size: 1.4rem;
		font-weight: 800;
		color: var(--primary);
		line-height: 1.1;
	}

	.news-month {
		font-size: 0.75rem;
		color: var(--text-secondary);
	}

	.news-body {
		flex: 1;
		min-width: 0;
	}

	.news-title {
		font-size: 1.15rem;
		margin-bottom: var(--space-2);
		color: var(--text);
	}

	.news-card:hover .news-title {
		color: var(--primary);
	}

	.news-summary {
		font-size: 0.9rem;
		line-height: 1.7;
		margin-bottom: var(--space-3);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.news-more {
		font-size: 0.85rem;
		font-weight: 600;
	}

	@media (max-width: 768px) {
		.news-card {
			flex-direction: column;
		}
	}
</style>
