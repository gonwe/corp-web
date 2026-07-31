<script context="module">
	export let newsListStore = store([]);
	export function formatDate(dateStr) {
		var originalDatetime = new Date(dateStr);
		var year = originalDatetime.getFullYear();
		var month = originalDatetime.getMonth() + 1;
		var day = originalDatetime.getDate();
		var formattedDateStr = year + '-' + month + '-' + day;
		return formattedDateStr;
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import NewsPageItem from './NewsPageItem.svelte';
	import { getNews } from '@/utils/request';
	import { store } from '@/utils';

	let newsList = [];
	let currentNews = {
		synopsis: '示例健康平台将一如既往',
		coverUrl: 'assets/image/news/pic.png'
	};

	onMount(async () => {
		const ret = await getNews();
		newsList = ret.items;
		newsListStore.set(ret.items);
		currentNews = ret.items[0];
		sessionStorage.setItem('newsList', JSON.stringify(ret.items));
	});
</script>

<div class="content-less bottom-shape text-light center-item text-color position-relative" style="z-index: 0;">
	<img src="assets/image/news/banner.png" height="37.5rem" width="100%" class="img-fluid" alt="" />

	<!-- <div class="container position-absolute" style="width: 46.9375rem;height: 41rem; z-index: 99;top: 50%; left: 50%; transform: translate(-50%, -50%);">
		<img src="assets/image/home/bluelight.png" class="position-absolute" alt="" />

		<div class="position-absolute w-100 text-center" style="top: 29%;">
			<h1 class="gradient-text mb-4">新闻播报</h1>
			<p class="logo-desc">某数字医疗产业集团</p>
		</div>
	</div> -->
</div>

<div class="news-area default-padding">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>新闻动态</h4>
				</div>
			</div>
		</div>
	</div>

	<div class="d-flex" style="margin-left: 10.6rem;">
		<div style="width: 47.1875rem; margin-top: 0.8rem">
			<div style=";" class="position-relative">
				{#if currentNews}
					<img style="height: 33rem;" src={currentNews.coverUrl} width="100%" class="" alt="" />
					<div class="position-relative" style="background: rgba(0,0,0,0.5);bottom: 1.8rem;width: 100%;">
						<p class="m-0 text-tips px-4 overflow-hidden w-100">{currentNews.synopsis}</p>
					</div>
				{/if}
			</div>
		</div>

		<div class="news-area-text" style="width: 44.3125rem; margin-left: 3.6rem;">
			<a href="#/news/list" class="more m-0 mb-3">更多> </a>
			{#if newsList}
				{#each newsList as news, index}
					{#if index < 3}
						<NewsPageItem
							{news}
							lenght={newsList.length}
							{index}
							on:mouseover={() => {
								currentNews = news;
							}} />
					{/if}
				{/each}
			{/if}
			<!-- <NewsPageItem />
			<NewsPageItem />
			<NewsPageItem /> -->
		</div>
	</div>
</div>

<style scoped>
	.more {
		height: 0.875rem;
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #9e9e9e;
		display: block;
		text-align: right;
		padding-right: 3rem;
	}
	.site-heading {
		margin-bottom: 3.75rem;
		overflow: hidden;
		margin-top: -0.3125rem;
	}
	.default-padding {
		padding-top: 5.78rem;
		padding-bottom: 1.1875rem;
	}
	.text-tips {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #ffffff;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
	}
</style>
