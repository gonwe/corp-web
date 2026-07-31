<script lang="ts">
	import { onMount } from 'svelte';
	import Swiper from 'swiper/bundle';
	import FunFactor from './FunFactor.svelte';
	import IndexLifeCycle from './IndexLifeCycle.svelte';
	import CoreServices from './CoreServices.svelte';
	import AboutCompany from './AboutCompany.svelte';
	import ContactUs from './ContactUs.svelte';
	import SwiperScoll from './SwiperScoll.svelte';
	import request, { getBanner } from '@/utils/request';
	import Banner1 from './Banner1.svelte';
	import Banner2 from './Banner2.svelte';
	import Banner3 from './Banner3.svelte';

	let swiper;
	let banners = [];

	let showQRCode = false;
	let showPhone = false;

	function toggleQRCode() {
		showQRCode = !showQRCode;
	}
	function togglePhone() {
		showPhone = !showPhone;
	}

	onMount(async () => {
		banners = await getBanner();
		swiper = new Swiper('.mySwiper', {
			spaceBetween: 30,
			centeredSlides: true,
			loop: true,
			autoplay: {
				delay: 2500,
				disableOnInteraction: false
			},
			pagination: {
				el: '.swiper-pagination',
				clickable: true
			},
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev'
			}
		});
	});
</script>

<div class="content-less bottom-shape text-light center-item text-color" style="z-index: 0;">
	<div class="swiper mySwiper">
		<div class="swiper-wrapper">
			{#if banners.length > 0}
				<Banner1 src={banners[0]} />
				<Banner2 src={banners[1]} />
				<Banner3 src={banners[2]} />
			{/if}
		</div>
		<div class="swiper-button-next" />
		<div class="swiper-button-prev" />
		<div class="swiper-pagination" />
	</div>
</div>

<div class="position-relative">
	<div class="container" style="width: 62.5rem;">
		<div style="display: flex; margin-top: 4.2rem; margin-bottom: 3.625rem;">
			<FunFactor style={'line-height: 1.5rem;margin-left: 1.76rem;'} value={7} />
			<FunFactor style={'line-height: 1.5rem;margin-left: 11.9rem;'} value={20} add={true} title={'全国连锁门店'} />
			<FunFactor style={'line-height: 1.5rem;margin-left: 11.46rem;'} value={150} add={true} title={'合作伙伴'} />
			<FunFactor style={'line-height: 1.5rem;margin-left: 11.65rem;'} value={2} desc={'亿人次'} title={'累计在线问诊量'} />
		</div>
	</div>

	<div id="btn-group">
		<!-- svelte-ignore a11y-mouse-events-have-key-events -->
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<div id="phone-button" class="text-center" on:mouseover={togglePhone} on:mouseout={togglePhone}>
			<img src="assets/image/home/phone.png" alt="" />
			<p style="font-size: .75rem; margin: 0; padding: 0;">电话咨询</p>
		</div>

		<!-- svelte-ignore a11y-mouse-events-have-key-events -->
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<div id="wechat-button" class="text-center" on:mouseover={toggleQRCode} on:mouseout={toggleQRCode}>
			<img src="assets/image/home/wechat.png" alt="" />
			<p style="font-size: .75rem; margin: 0; padding: 0;">微信客服</p>
		</div>

		{#if showQRCode}
			<div class="wechat-qr text-center">
				<p class="mb-0">扫码咨询</p>
				<img class="text-center" src="assets/image/wechat.png" alt="" style="width: 6.5rem; height: 6.5rem;" />
			</div>
		{/if}

		{#if showPhone}
			<div class="phone-content text-center">
				<p class="mb-0">028-26222228</p>
			</div>
		{/if}
	</div>
</div>

<IndexLifeCycle />

<!-- Start 产业综合服务商 ============================================= -->
<div class="service-area bottom-less bg-cover mt-5">
	<div class="container">
		<div class="d-flex justify-content-center">
			<div class="index-heading text-center">
				<h4 style="margin-bottom: .4rem;">数字医疗产业综合服务商</h4>
				<p class="m-0">以“医+药+养”为特色的新型发展战略</p>
			</div>
		</div>
	</div>
	<div style="width: 100%; margin: 0 auto">
		<div class="thumb"><img src="assets/image/lifecycle.png" alt="Thumb" height="100%" width="100%" /></div>
	</div>

	<div class="container" style="margin-top: 1.33rem;">
		<div class="single-class position-relative">
			<img class="" src="assets/image/slang1.png" alt="" height="100%" width="100%" />
			<div class="position-absolute desc">
				<h4>“医”</h4>
				<p style="margin-top: 1.7rem;margin-bottom: .75rem;margin-left: 1.2rem !important;line-height: 1.625rem;">
					以互联网为载体和技术手段的健康教育、医疗信息查询、电子健康档案、疾病风险评估、在线疾病咨询、电子处方、远程会诊、及远程治疗和康复等多种形式为客户提供专业的健康医疗服务；
				</p>
			</div>
		</div>

		<div class="single-class position-relative">
			<img class="" src="assets/image/slang2.png" alt="" height="100%" width="100%" />
			<div class="position-absolute desc" style="left: 53rem !important;">
				<h4>“药”</h4>
				<p style="margin-top: 1.7rem;margin-bottom: .75rem;margin-left: 1.2rem !important;line-height: 1.625rem;">
					以“互联网+大数据+可追溯系统”为基石，以强大的供应链基础，确保客户能够获得高质量、安全和有效的药品，提供“实体门店+O2O平台+24小时无人售药设备”等全方位便捷购药方式，7*24小时全天候为客户提供更便捷、更智能、更省心的医药健康服务。
				</p>
			</div>
		</div>

		<div class="single-class position-relative">
			<img class="" src="assets/image/slang3.png" alt="" height="100%" width="100%" />
			<div class="position-absolute desc">
				<h4>“养”</h4>
				<p style="margin-top:1.7rem;margin-bottom: .75rem; margin-left: 1.2rem !important; line-height: 1.5rem;">
					智慧养老服务模式“系统+服务+老人+终端”，以物联网、呼叫中心、移动互联网等先进科技技术手段，构建“互联网+居家养老”生态链服务体系，为空巢老人，失能、半失能老人提供生命健康应急保障；
				</p>
			</div>
		</div>
	</div>
</div>
<!-- End 产业综合服务商 -->

<CoreServices />

<!-- Start 合作伙伴 ============================================= -->
<div class="partner-area pb-0" style="padding-top: 5.7rem;">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>合作伙伴</h4>
				</div>
			</div>
		</div>
	</div>
</div>

<!-- End 合作伙伴 -->
<SwiperScoll />

<AboutCompany />

<ContactUs />

<style scoped>
	.single-class {
		/* margin: 0 auto; */
		margin-top: 1.25rem !important;
		margin-bottom: 2rem;
	}
	.single-class .desc {
		top: 3rem;
		left: 3.63rem;
		width: 22rem;
		z-index: 99;
		font-size: 0.88rem;
		font-family: Source Han Sans CN;
		font-weight: 500;
		color: #222222;
		line-height: 1rem;
	}
	.single-class .desc p {
		text-align: justify;
	}

	#btn-group {
		position: fixed;
		top: 68vh;
		right: 1rem;
		height: 11.25rem;
		width: 3.75rem;
		z-index: 99;
	}

	#phone-button {
		width: 3.75rem;
		height: 3.6875rem;
		background: #ffffff;
		border: 0.0625rem solid #eeeeee;
		box-shadow: 0rem 0rem 0.8rem 0.125rem rgba(99, 104, 108, 0.08);
		border-radius: 0.625rem 0.625rem 0rem 0rem;
		z-index: 99;
	}

	#wechat-button {
		width: 3.75rem;
		height: 3.6875rem;
		background: #ffffff;
		border: 0.0625rem solid #eeeeee;
		box-shadow: 0rem 0rem 0.8rem 0.125rem rgba(99, 104, 108, 0.08);
		border-radius: 0rem 0rem 0.625rem 0.625rem;
	}

	#phone-button:hover {
		cursor: pointer;
	}

	#wechat-button:hover {
		cursor: pointer;
	}

	.phone-content {
		/* 替换为您的电话号码 */
		position: absolute;
		top: 0rem;
		right: 4.375rem;
		background-color: #65a1fd;
		/* color: white; */
		padding: 0.3125rem;
		border-radius: 0.3125rem;
		display: block;
		width: 9.5625rem;
		height: 2.5rem;
		background: #ffffff;
		border: 0.0625rem solid #eeeeee;
		box-shadow: 0rem 0rem 1rem 0.125rem rgba(99, 104, 108, 0.16);
		border-radius: 0.375rem;
	}

	.wechat-qr {
		/* 替换为您的电话号码 */
		position: absolute;
		bottom: -0.9375rem;
		right: 4.375rem;
		padding: 0.3125rem;
		border-radius: 0.3125rem;
		display: block;
		width: 9.5625rem;
		height: 9.375rem;
		background: #ffffff;
		border: 0.0625rem solid #eeeeee;
		box-shadow: 0rem 0rem 1rem 0.125rem rgba(99, 104, 108, 0.16);
		border-radius: 0.375rem;
	}
</style>
