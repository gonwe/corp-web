<script lang="ts">
	import { getNeswDetail } from '@/utils/request';
	import { onMount } from 'svelte';
	import { formatDate } from './NewsPage.svelte';
	export let news = {
		title: '急急急',
		isTop: true,
		coverUrl: 'http://47.109.128.141:30400/Upload/2023/11/22/15165552743877.jpg',
		synopsis: '今晚吃鸡',
		content:
			'<p>辅导教师分厘卡圣诞节分厘卡圣诞节分厘卡三大军阀势力扩大解放立刻撒旦解放昆仑山反抗螺丝钉解放了电视机分厘卡圣诞节看发到手机开发环境ui如今看来就是的那份v哦IP为飞机飞过</p>',
		tenantId: 1300000000001,
		createTime: '2023-11-22 17:41:39',
		updateTime: null,
		createUserId: 1300000000101,
		updateUserId: null,
		isDelete: false,
		id: 15165554792389
	};
</script>

<div class="news-item border-bottom" role="button">
	<div>
		<a href={`#/news/list/${news?.id}`} class="text-primary font-weight-normal">
			<div class="d-flex justify-content-between align-items-end">
				<h5 class="">{news?.title}</h5>
				<p class="text-right m-0">{formatDate(news?.createTime)}</p>
			</div>
			<p class="mb-1 news-content">
				{@html news?.synopsis}
			</p>
		</a>
	</div>
</div>

<style scoped>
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

	.news-item .text-right {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #aeaeae;
	}

	.news-item a {
		font-weight: 300;
		color: #0830ac;
	}

	.news-item:hover {
		box-shadow: 0 0 1.125rem #ccc;
	}
	.news-content {
		overflow: hidden;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		height: 3.2rem;
	}
</style>
