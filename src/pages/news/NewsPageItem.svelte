<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import { formatDate } from './NewsPage.svelte';

	export let news;
	export let lenght = 0;
	export let index = 0;

	const dispatch = createEventDispatcher();
	function handleMouseOver() {
		dispatch('mouseover', news);
	}
</script>

<!-- svelte-ignore a11y-mouse-events-have-key-events -->
<!-- svelte-ignore a11y-interactive-supports-focus -->
<!-- svelte-ignore a11y-mouse-events-have-key-events -->
<div class="news-item w-100" role="button" on:mouseover={handleMouseOver}>
	<div>
		<hr />
		<div class="d-flex justify-content-between align-items-center mt-2">
			<h5 class="m-0 mt-2 news-title">{news.title}</h5>
			<p class="text-right m-0 pt-1">{formatDate(news.createTime)}</p>
		</div>
		<p class="mb-0 news-content">
			{@html news.synopsis}
		</p>
		<a href={`#/news/list/${news.id}`} class="cat-detail" style="">
			查看详情
			<img src="assets/image/news/arrow.png" alt="" />
		</a>
		{#if index == lenght - 1}
			<hr />
		{/if}
	</div>
</div>

<style scoped>
	.cat-detail {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #0830ac;
	}
	.news-item {
		width: 41.6875rem;
		cursor: pointer;
		padding: 1.5rem;
		padding-top: 0;
		padding-bottom: 0;
	}
	.news-item h5 {
		font-size: 1rem;
		font-family: Source Han Sans CN Medium;
		font-weight: 500;
		color: #222222;
	}

	.news-item p {
		overflow: hidden;
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #222222;
	}

	.news-item .text-right {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #aeaeae;
	}

	.news-item a {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #0830ac;
	}

	.news-item:hover {
		box-shadow: 0 0 1.125rem #ccc;
	}

	.news-content {
		height: 6rem;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
	}
</style>
