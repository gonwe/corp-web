<script lang="ts">
	import { onMount } from 'svelte';
	import NewsListPageItem from './NewsListPageItem.svelte';
	import { getNews } from '@/utils/request';

	let response = {
		hasNextPage: false,
		hasPrevPage: false,
		items: [
			{
				// 项目详情
			}
		],
		page: 1,
		pageSize: 20,
		total: 10,
		totalPages: 1
	};

	let newsList = [];
	let currentPage = 1;
	let totalPages = 10;

	function handlePageChange(page) {
		if (page >= 1 && page <= totalPages) {
			currentPage = page;
		}
	}

	onMount(async () => {
		response = await getNews(currentPage, 20);
		console.log(response);
		totalPages = response.totalPages;

		if (currentPage > totalPages) {
			currentPage = totalPages;
		}

		newsList = response.items;
		console.log(newsList);
		sessionStorage.setItem('newsList', JSON.stringify(newsList));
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

<div class="news-area default-padding" style="background-color: #f7f7f7;">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>新闻动态</h4>
				</div>
			</div>
		</div>
	</div>

	<div class="container">
		<div class="bg-white">
			{#if newsList}
				{#each newsList as news}
					<NewsListPageItem {news} />
				{/each}
			{/if}
		</div>

		<!-- <nav>
			<ul class="pagination">
				{#if currentPage > 1}
					<li class="page-item">
						<a class="page-link" href="#" on:click={() => handlePageChange(currentPage - 1)}> 上一页 </a>
					</li>
				{/if}

				{#each Array(totalPages) as _, i}
					{#if i + 1 === currentPage}
						<li class="page-item active">
							<a class="page-link" href="#">
								{i + 1}
							</a>
						</li>
					{:else}
						<li class="page-item">
							<a class="page-link" href="#" on:click={() => handlePageChange(i + 1)}>
								{i + 1}
							</a>
						</li>
					{/if}
				{/each}

				{#if currentPage < totalPages}
					<li class="page-item">
						<a class="page-link" href="#" on:click={() => handlePageChange(currentPage + 1)}> 下一页 </a>
					</li>
				{/if}
			</ul>
		</nav> -->
	</div>
</div>

<style>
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
	.shadow-item {
		background: #fff;
		box-shadow: 0 0 0.625rem #ccc;
	}

	.gradient-text {
		margin: 0 auto;
		width: 34.0625rem;
		height: 5rem;
		font-size: 4.375rem;
		font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
		font-weight: 400;
		letter-spacing: 1.25rem;
		color: #ffffff;
		text-shadow: 0rem 0.25rem 0.3125rem rgba(0, 0, 0, 0.2);
		line-height: 5.125rem;
		display: inline-block;
		background: linear-gradient(0deg, rgba(0, 0, 0, 0.1) 0%, rgba(255, 255, 255, 1) 20%);
		-webkit-background-clip: text;
		-moz-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.logo-desc {
		margin: 0 auto;
		height: 1.3125rem;
		font-size: 1.375rem;
		font-family: DengXian;
		font-weight: bold;
		color: #ffffff;
		line-height: 1.6875rem;
		letter-spacing: 0.625rem;
	}
</style>
