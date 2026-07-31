<script>
	import { onMount } from 'svelte';

	export let value = 100;
	export let add = false;
	export let desc = '';
	export let title = '集团成员公司';
	export let style = '';

	let number = 0;
	let interval;

	onMount(() => {
		interval = setInterval(() => {
			number += 1; // 每次增加1
			if (number >= value) {
				clearInterval(interval);
			}
		}, 300 / value); // 每100毫秒增加一次

		// 在组件销毁时清除定时器
		return () => {
			clearInterval(interval);
		};
	});
</script>

<div class="text-center" style={style}>
	<div class="number">{number}{add ? '+' : ''}<span class="desc">{desc}</span></div>
	<div class="title">{title}</div>
</div>

<style>
	.number {
		font-size: 2.8125rem;
		font-family: '';
		font-weight: bold;
		color: #0830ac;
		margin-bottom: 0rem;
	}
	.title {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #222222;
	}
	.desc {
		width: 2.625rem;
		height: 0.875rem;
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #222222;
	}
</style>
