<script lang="ts">
	import { getNeswDetail } from '@/utils/request';
	import { onMount } from 'svelte';
	import { formatDate, newsListStore } from './NewsPage.svelte';
	let newsDetail;
	export let params: {
		id: number;
	};

	$: {
		console.log(params);
		getDetail();
	}

	let lastId;
	let nextId;

	onMount(() => {
		// 页面默认回到顶部

		getDetail();
	});

	async function getDetail() {
		window.scrollTo(0, 0);
		sessionStorage.getItem('newsList');
		const news = JSON.parse(sessionStorage.getItem('newsList')) || [];
		// console.log(news);

		if (news.length > 0 && params.id) {
			newsDetail = news.find(item => item.id == params.id);
			let currentIndex = news.findIndex(item => item.id == params.id);
			lastId = news[currentIndex - 1];
			nextId = news[currentIndex + 1];
		} else {
			newsDetail = await getNeswDetail(params.id || 15165554792389);
		}
		// console.log(newsDetail, lastId, nextId);
	}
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
		<div class="news-item">
			<h5>{newsDetail?.title}</h5>
			<p class="news-date">{formatDate(newsDetail?.createTime)}</p>
			<div class="border-bottom border-top pt-4 pb-4">
				<!-- <img src={newsDetail?.coverUrl} class="img-fluid" alt="" /> -->
				<p class="mb-3">
					{#if newsDetail?.content}
						{@html newsDetail.content}
					{/if}
				</p>
				<!-- <p class="mb-3">
					这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容...
				</p>
				<p class="mb-3">
					这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容...
				</p>
				<p class="mb-3">
					这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容...
				</p>
				<p class="mb-3">
					这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容...
				</p>
				<p class="mb-3">
					这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容，这是一段新闻内容...
				</p> -->
			</div>

			<div class="mt-4">
				<div class="d-flex">
					<div>上一篇</div>
					<div class="mx-4">
						{#if lastId}
							<a href="#/news/list/{lastId.id}">{lastId.title}</a>
						{:else}
							<a href="#" on:click|preventDefault={() => {}}>无</a>
						{/if}
					</div>
				</div>
				<div class="d-flex">
					<div>下一篇</div>
					<div class="mx-4">
						{#if nextId}
							<a href="#/news/list/{nextId.id}">{nextId.title}</a>
						{:else}
							<a href="#" on:click|preventDefault={() => {}}>无</a>
						{/if}
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<style scoped>
	.container {
		width: 56.25rem;
	}
	.news-item {
		cursor: pointer;
		padding: 1.375rem;
		/* padding-top: 0; */
	}
	.news-item h5 {
		font-size: 1rem;
		font-family: Source Han Sans CN Medium;
		font-weight: 500;
		color: #222222;
	}

	.news-item p {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #222222;
	}

	.news-item .news-date {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #aeaeae;
	}
</style>
