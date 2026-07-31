<script lang="ts">
	import { getHonor } from '@/utils/request';
	import { onMount } from 'svelte';

	let honors;

	onMount(async () => {
		// 获取信息
		const ret = await getHonor();
		honors = ret;
		console.log(honors);
	});
</script>

<div class="container-fluid d-flex" style="margin: 0 auto;width:96.875rem ; height: 23rem;background-color: #F4F5F6; overflow: hidden;white-space: nowrap;">
	{#if honors}
		{#each honors as item}
			<div style="width: 22.5rem;" class="mt-2 mx-4 scrolling-div">
				<div style="height: 20rem;width: 22.5rem; ">
					<img src={item.coverUrl} height="100%" width="100%" alt="" />
				</div>
				<div
					style="height: 2.5rem;font-size: 1.125rem;line-height: 2.5rem;background-color: #4C4C4C;"
					class="mt-1 text-white text-center font-weight-bold">
					<span>{item.title}</span>
				</div>
			</div>
		{/each}

		<!-- 轮播完成防止留白 -->
		<!-- 怎么确定尾部需要几张防止留白，3 张是怎么得出的？其实就是上面： 盒子宽度 / 单个图片宽度 = 一屏几张留白图 -->
		{#each honors as item, index}
			{#if index < 4}
				<div style="width: 22.5rem;" class="mt-2 mx-4 scrolling-div">
					<div style="height: 20rem;width: 22.5rem; ">
						<img src={item.coverUrl} height="100%" width="100%" alt="" />
					</div>
					<div
						style="height: 2.5rem;font-size: 1.125rem;line-height: 2.5rem;background-color: #4C4C4C;"
						class="mt-1 text-white text-center font-weight-bold">
						<span>{item.title}</span>
					</div>
				</div>
			{/if}
		{/each}
	{:else}
		{#each [1, 2, 3, 4, 5] as i}
			<div style="width: 22.5rem;" class="mt-2 mx-4 scrolling-div">
				<div style="height: 20rem;width: 22.5rem; background-color: #FFF" />
				<div
					style="height: 2.5rem;font-size: 1.125rem;line-height: 2.5rem;background-color: #4C4C4C;"
					class="mt-2 text-white text-center font-weight-bold" />
			</div>
		{/each}
	{/if}
</div>

<style scoped>
	@keyframes scrollLeft {
		100% {
			transform: translateX(-127.5rem);
		}
	}

	.scrolling-div {
		animation: scrollLeft 20s linear infinite;
	}
</style>
