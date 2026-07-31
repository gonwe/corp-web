<script>
	import { onMount } from 'svelte';
	import Marqueeck from 'svelte-fast-marquee';

	let group1 = [
		'assets/image/friends/1.png',
		'assets/image/friends/2.png',
		'assets/image/friends/3.png',
		'assets/image/friends/4.png',
		'assets/image/friends/5.png',
		'assets/image/friends/1.png',
		'assets/image/friends/2.png',
		'assets/image/friends/3.png'
	];
	let group2 = [
		'assets/image/friends/6.png',
		'assets/image/friends/7.png',
		'assets/image/friends/8.png',
		'assets/image/friends/9.png',
		'assets/image/friends/10.png',
		'assets/image/friends/6.png',
		'assets/image/friends/7.png',
		'assets/image/friends/8.png'
	];
	let group3 = [
		'assets/image/friends/11.png',
		'assets/image/friends/12.png',
		'assets/image/friends/13.png',
		'assets/image/friends/14.png',
		'assets/image/friends/15.png',
		'assets/image/friends/11.png',
		'assets/image/friends/12.png',
		'assets/image/friends/13.png'
	];
	let group4 = [
		'assets/image/friends/16.png',
		'assets/image/friends/17.png',
		'assets/image/friends/18.png',
		'assets/image/friends/19.png',
		'assets/image/friends/20.png',
		'assets/image/friends/16.png',
		'assets/image/friends/17.png',
		'assets/image/friends/18.png'
	];

	function preloadImages(imageUrls) {
		let loadedImages = [];
		let totalImages = imageUrls.length;
		let loadedCount = 0;

		function imageLoaded() {
			loadedCount++;
			if (loadedCount === totalImages) {
				// 所有图片加载完成
				console.log('所有图片加载完成');
				// 可以在这里执行后续操作，如显示图片等
			}
		}

		for (let i = 0; i < totalImages; i++) {
			let image = new Image();
			image.src = imageUrls[i];
			image.onload = imageLoaded;
			loadedImages.push(image);
		}
	}
	let preload = false;

	onMount(() => {
		preloadImages(group1);
		preloadImages(group2);
		preloadImages(group3);
		preloadImages(group4);
		preload = true;
	});
</script>

<div class="container mb-5">
	{#if preload}
		<Marqueeck speed={90} pauseOnHover={true}>
			<div class="d-flex justify-content-between">
				{#each group1 as item}
					<img src={item} alt="" />
				{/each}
			</div>
		</Marqueeck>

		<Marqueeck speed={110} pauseOnHover={true}>
			<div class="d-flex justify-content-between">
				{#each group2 as item}
					<img src={item} alt="" />
				{/each}
			</div>
		</Marqueeck>

		<Marqueeck speed={90} pauseOnHover={true}>
			<div class="d-flex justify-content-between">
				{#each group3 as item}
					<img src={item} alt="" />
				{/each}
			</div>
		</Marqueeck>

		<Marqueeck speed={110} pauseOnHover={true}>
			<div class="d-flex justify-content-between">
				{#each group4 as item}
					<img src={item} alt="" />
				{/each}
			</div>
		</Marqueeck>
	{/if}
</div>

<style>

	img {
		backface-visibility: hidden;
		transform: translateZ(0);
	}
</style>
