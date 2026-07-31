<script lang="ts">
	export let src = 'assets/image/banner/banner1.png';
</script>

<div class="swiper-slide">
	<div class="position-relative slide">
		<img {src} height="100%" width="100%" class="img-fluid" alt="" />
		<p class="l1">互联网医院</p>
		<p class="l2">全科在线问诊</p>
		<p class="l3">药品批发</p>
		<p class="l4">线上购药(O2O)/B2C/B2B</p>

		<p class="r1">DTP专业药房</p>
		<p class="r2">无陪护康养计划</p>
		<p class="r3">慢病管理服务</p>
		<p class="r4">24小时无人智慧药房</p>
	</div>
</div>

<style scoped>
	.slide {
		width: 100%;
		height: 100%;
		overflow: hidden;
	}
	.slide p {
		margin: 0;
		font-size: 1.375rem;
		font-family: "Source Han Sans CN", sans-serif; font-weight: 700;
		font-weight: 400;
		color: #0650bc;
		position: absolute;
	}

	.l1 {
		top: 29.3%;
		left: 26.8%;
	}
	.l2 {
		top: 41.3%;
		left: 21.8%;
	}
	.l3 {
		top: 41.3%;
		left: 32%;
	}
	.l4 {
		top: 53.9%;
		left: 22.5%;
		font-size: 1.16rem !important;
	}
	.r1 {
		top: 29.3%;
		right: 24.8%;
	}
	.r2 {
		top: 41.3%;
		right: 27.5%;
	}
	.r3 {
		top: 41.3%;
		right: 18.5%;
	}
	.r4 {
		top: 53.8%;
		right: 22.2%;
	}
</style>
