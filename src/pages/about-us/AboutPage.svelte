<script lang="ts">
	import FunFactor from '../home/FunFactor.svelte';
	import HonorScroll from './HonorScroll.svelte';


</script>

<!-- Start Banner ============================================= -->
<div class="content-less bottom-shape text-light center-item text-color position-relative" style="z-index: 0;">
	<img src="assets/image/aboutus/banner.jpg" height="37.5rem" width="100%" class="img-fluid" alt="" />

	<div class="container position-absolute" style="width: 46.9375rem;height: 41rem; z-index: 99;top: 50%; left: 60%; transform: translate(0%, -50%);">
		<div class="position-absolute text-center box" style="top: 36%; ">
			<h1 class="gradient-text mb-4 mt-4">关于我们</h1>
			<p class="hr mb-2" />
			<p class="logo-desc">数字医疗产业综合服务商</p>
		</div>
	</div>
</div>

<!-- Start 数量统计 ============================================= -->
<div class="position-relative" style="background-color: #F4F5F6;padding-top: 3.8125rem;padding-bottom: 3.625rem;">
	<div class="container" style="width: 62.5rem;">
		<div style="display: flex;" class="d-flex justify-content-between">
			<FunFactor value={7} />
			<FunFactor value={20} add={true} title={'全国连锁门店'} />
			<FunFactor value={150} add={true} title={'合作伙伴'} />
			<FunFactor value={2} desc={'亿人次'} title={'累计在线问诊量'} />
		</div>
	</div>
</div>
<!-- End 数量统计 -->

<div class="team-area bottom-less" style="width:93.88rem; margin: 1.875rem auto 3.75rem; ">
	<div class="works-about-area overflow-hidden">
		<div class="">
			<div class="company-about-items company-padding position-relative">
				<div class="thumb"><img src="assets/image/aboutus/about-us.png" alt="Thumb" width="100%" /></div>
				<div class="position-absolute" style="width: 34.375rem; top: 5rem; left: 62%;">
					<h5 class="text-white" style="font-size: 1.375rem;">关于我们</h5>
					<div class="mt-4 about-us-desc">
						<p>和泰堂医药科技集团，以“医+药+养”为特色的新型发展战略，以数字化、产业化创新医药流通模式，实现全产业链的高效、创新的新型服务体系。</p>
						<p>
							和泰堂医药科技集团抢抓数字医疗产业发展机遇，结合产业发展的综合需要，整合集团旗下五大系统服务商，帮助产业链上的企业提供从建设到运营的全生命周期协同服务。帮助慢性病患者、老年人的用药需求提供全生命周期的指导服务，协助管理好老年群体自身健康、安全、康养等居家养老服务，经过团队的努力，公司已成为数字医药产业集群化、配套服务多元化、运营赋能规模化的数字医药产业综合服务商。
						</p>
						<p>
							集团全资和控股企业包括和泰堂互联网科技有限公司、和泰堂互联网医院有限公司、和泰堂大药房有限公司、和泰堂智慧药房有限公司等5家医疗、医药全资控股企业，以全产业链条的业务布局赋能数字医药创新企业，帮助需要数字化经营的企业转型、升级改造，并为地方政府提供运营、协助监管的落地解决方案。
						</p>
						<p>未来和泰堂医药科技集团将一如既往，当好产业建设的“引领者”，产业落地的“服务生”。</p>

						<p>
							业务板块：药品供应链管理、B2B平台、B2C平台、O2O平台、互联网医院、DTP专业药房、零售连锁标准药房、24小时智慧无人药房、24小时便利店、无陪护康养服务。
						</p>
					</div>
				</div>
			</div>

			<div class="row mb-4 justify-content-center">
				<div style="width: 32%;">
					<div class="d-flex shadow-item justify-content-between">
						<div class=" about-text" style="width:15rem; padding-left: 10%;">
							<h5>价值观</h5>
							<p>共创、共建、共享</p>
						</div>
						<div><img src="assets/image/aboutus/about-1.png" alt="" width="100%" height="100%" /></div>
					</div>
				</div>

				<div style="width: 32%; margin-left:1.63%;">
					<div class="d-flex shadow-item justify-content-between">
						<div class="about-text" style="width: 15rem; padding-left: 10%">
							<h5>使命</h5>
							<p>全生命周期健康管理守护者</p>
						</div>
						<div><img src="assets/image/aboutus/about-2.png" alt="" width="100%" height="100%" /></div>
					</div>
				</div>

				<div style="width: 32%; margin-left:1.63%">
					<div class="d-flex shadow-item justify-content-between">
						<div class=" about-text" style="width:15rem; padding-left: 10%;">
							<h5>愿景</h5>
							<p>让老百姓吃得起药，看得起病，成为老百姓生命健康的忠实服务商。</p>
						</div>
						<div><img src="assets/image/aboutus/about-3.png" alt="" width="100%" height="100%" /></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<!-- Start 合作伙伴 ============================================= -->
<div class="clients-area default-padding" style="background-color: #F4F5F6;">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>和泰堂成员</h4>
				</div>
			</div>
		</div>
	</div>

	<div class="container d-flex align-items-center" style="margin: 0 auto;">
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">01</h1>

			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂互联网医院有限公司</p>
		</div>
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">02</h1>

			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂互联网科技有限公司</p>
		</div>
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">03</h1>

			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂大药房连锁有限公司</p>
		</div>
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">04</h1>
			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂药业有限公司</p>
		</div>
	</div>

	<div class="container d-flex justify-content-center align-items-center" style="margin: 0 auto; margin-top: .8125rem">
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">05</h1>
			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂专业药房有限公司</p>
		</div>
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">06</h1>

			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂商贸有限公司</p>
		</div>
		<div
			class="text-center vertical-center mx-2 mb-2 position-relative"
			style="width: 19.875rem;height: 5.25rem; background: linear-gradient(0deg, #E2E8FB 0%, #FFFFFF 100%);">
			<h1 class="p-0 m-0 text-center position-absolute big-number" style="z-index: 1;">07</h1>
			<p class="p-0 m-0 number-name" style="z-index: 99;">四川和泰堂智慧药房运营有限公司</p>
		</div>
	</div>
</div>
<!-- End 合作伙伴 -->

<div class="clients-area default-padding" style="padding-bottom: 5.375rem;">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>荣誉资质</h4>
				</div>
			</div>
		</div>
	</div>

	<HonorScroll />
</div>

<style scoped>
	.about-us-desc {
		width: 36.56rem;
		height: 26.75rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #ffffff;
		padding-right: 2rem;
	}
	.about-us-desc > p {
		text-indent: 1.6rem;
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.72rem;
		color: white;
		text-align: justify;
	}

	.default-padding {
		padding-top: 5.7rem;
		padding-bottom: 5.1875rem;
	}

	@keyframes scrollLeft {
		100% {
			transform: translateX(-127.88rem);
		}
	}

	.big-number {
		font-size: 4.3125rem;
		font-family: Arial;
		font-weight: bold;
		color: rgba(34, 34, 34, 0.04);
		text-shadow: 0px 1px 0px #ffffff;
	}
	.number-name {
		font-size: 1rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #222222;
	}
	.scrolling-div {
		animation: scrollLeft 10s linear infinite;
	}

	.vertical-center {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.shadow-item {
		background: #fff;
		box-shadow: 0 0 0.625rem #ccc;
		border-radius: 0.625rem;
	}

	.hr {
		margin: 0 auto;
		width: 12.0625rem;
		height: 0.0625rem;
		background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.98) 47%, rgba(255, 255, 255, 0) 100%);
	}

	.box {
		width: 24rem;
		height: 10.8125rem;
		background: rgba(255, 255, 255, 0.08);
		border: 0.0625rem solid #ffffff;
		border-radius: 0.125rem;
		align-items: center;
	}

	.gradient-text {
		margin: 0 auto;
		width: 21.3125rem;
		height: 2.875rem;
		font-size: 3.125rem;
		font-family: Source Han Sans CN;
		font-weight: 500;
		color: #ffffff;
	}

	.logo-desc {
		margin: 0 auto;
		width: 18.3125rem;
		height: 1.3125rem;
		font-size: 1.375rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #ffffff;
		line-height: 1.6875rem;
		letter-spacing: 0.125rem;
	}

	.about-text h5 {
		margin-top: 1.8rem;
		height: 1.125rem;
		font-size: 1.125rem;
		font-family: Source Han Sans CN Medium;
		font-weight: 500;
		color: #222222;
	}

	.about-text p {
		font-size: 0.875rem;
		font-family: Source Han Sans CN;
		font-weight: 300;
		color: #222222;
		line-height: 30px;
		margin: 0;
		text-align: justify;
	}
</style>
