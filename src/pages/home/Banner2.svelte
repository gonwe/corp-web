<script lang="ts">
	export let src = 'assets/image/banner/banner2.png';
</script>

<div class="swiper-slide">
	<div class="position-relative slide">
		<img {src} height="100%" width="100%" class="img-fluid" alt="" />
		<div class="container position-absolute banner-text-container">
			<div class="position-absolute w-100 text-right">
				<h1 class="banner-title">互联网医院平台</h1>
				<p class="banner-desc">全科在线诊疗优选合作平台</p>
				<div class="banner-content float-right">
					<img src="assets/image/banner/banner2-circle.png" class="position-absolute" alt="" />
					<p>为泛医疗行业提供及时性、全天候、高质量的医疗服务</p>
				</div>
			</div>
		</div>
	</div>
</div>

<style scoped>
	.banner-text-container {
		width: 46.9375rem;
		height: 26rem;
		z-index: 99;
		top: 11.1875rem;
		right: 20.125rem;
	}

	.banner-title {
		font-size: 3.4375rem;
		font-family: "Source Han Sans CN", sans-serif; font-weight: 700;
		font-weight: 400;
		color: #ffffff;
		margin-bottom: 1.6875rem;
	}

	.banner-desc {
		font-size: 1.625rem;
		font-family: "Source Han Sans CN", sans-serif; font-weight: 700;
		font-weight: 400;
		color: #ffffff;
	}
	.banner-content {
		margin-top: 2rem;
		width: 43.25rem;
		height: 5.1875rem;
		background: rgba(255, 255, 255, 0.07);
		border-radius: 2.625rem;
		display: flex;
		justify-content: center;
		align-items: center;
	}
	.banner-content img {
		width: 43.25rem;
		height: 5.1875rem;
	}
	.banner-content p {
		margin: 0;
		letter-spacing: 0.1875rem;
		font-size: 1.5rem;
		font-family: "Source Han Sans CN", sans-serif; font-weight: 700;
		font-weight: 400;
		color: #ffffff;
	}
	.slide {
		width: 100%;
		height: 100%;
		overflow: hidden;
	}
</style>
