<script lang="ts">
	export let src = 'assets/image/banner/banner.png';
</script>

<div class="swiper-slide">
	<div class="position-relative slide">
		<img {src} height="100%" width="100%" class="img-fluid" alt="" />

		<div class="container banner-text-container">
			<img
				src="assets/image/home/bluelight.png"
				class="position-absolute"
				alt=""
				style="width: 46.9375rem;height: 26rem;top: 52%; left: 50%; transform: translate(-50%, -50%);" />
			<img
				src="assets/image/home/logo.png"
				class="position-absolute"
				alt=""
				style="width: 26.3125rem;height:13.875rem;top: 50%; left: 50%; transform: translate(-50%, -50%);" />

			<div class="position-absolute w-100 text-center">
				<h1 class="banner-title">数字医疗产业综合服务商</h1>
				<p class="banner-desc">以“医+药+养”为特色的新型发展战略</p>
			</div>
		</div>
	</div>
</div>

<style scoped>
	.banner-text-container {
		width: 46.94rem;
		height: 26rem;
		position: absolute;
		z-index: 99;
		top: 6.19rem;
		left: 36.56rem;
		right: 36.56rem;
	}

	.banner-title {
		padding-top: 9.8125rem;
		margin-bottom: 0.9375rem;
		font-size: 3.125rem;
		font-family: Source Han Sans CN Medium;
		font-weight: 500;
		color: #ffffff;
		text-shadow: 0px 4px 5px rgba(0, 0, 0, 0.19);
		background: linear-gradient(0deg, #00d8ff 0%, #d8f9ff 20%);
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.banner-desc {
		margin: 0 auto;
		color: #ffffff;
		font-size: 1.25rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #ffffff;
	}
	.slide {
		width: 100%;
		height: 100%;
		overflow: hidden;
	}
</style>
