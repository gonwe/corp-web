<script lang="ts">
	import { onMount } from 'svelte';
	import SwiperScoll from '../home/SwiperScoll.svelte';
	import { getParners } from '@/utils/request';

	let partners = [
		{
			title: '金舵手软件',
			coverUrl: 'http://api.oc.schetaitang.com/Upload/2023/11/28/15234487343557.png',
			content:
				'<p><span style="font-size: 14px;"> &nbsp; &nbsp; &nbsp; &nbsp;成都金舵手软件有限公司是国内医药行业软件精品提供商。公司拥有专业的开发团队、的服务团队、敬业的销售团队。</span></p><p><span style="font-size: 14px;"> &nbsp; &nbsp; &nbsp; &nbsp;公司坚持以“客户上”为服务宗旨，倡导“专业、务实、、创新”的企业精神。力求以快的速度、有效的方法、的技术为客户提供完善的信息化应用解决方案。</span></p>',
			tenantId: 1300000000001,
			createTime: '2023-11-28 23:17:20',
			updateTime: '2023-11-28 23:17:43',
			createUserId: 1300000000101,
			updateUserId: 1300000000101,
			isDelete: false,
			id: 15234488080325
		},
		{
			title: '深圳医合智联',
			coverUrl: 'http://api.oc.schetaitang.com/Upload/2023/11/28/15234478935237.png',
			content:
				'<p><span style="color: rgb(34, 34, 34); background-color: rgb(255, 255, 255); font-size: 14px;"> &nbsp; &nbsp; &nbsp; &nbsp;深圳医智联科技有限公司，专注于医疗耗材、物资、设备管理的物联网解决方案，以物联网为基础，以用户体验为切入点，专注研发医院内各业务场景的物资、设备管理优化应用，自主研发医院内物流智能设备和信息平台产品，定制化的医疗物资场景内流通及管理解决方案，打造医院智能医居式集成服务解决方案。</span></p>',
			tenantId: 1300000000001,
			createTime: '2023-11-28 23:16:25',
			updateTime: '2023-11-28 23:16:40',
			createUserId: 1300000000101,
			updateUserId: 1300000000101,
			isDelete: false,
			id: 15234481043653
		},
		{
			title: '桃子健康',
			coverUrl: 'http://api.oc.schetaitang.com/Upload/2023/11/28/15234473645253.png',
			content:
				'<p style="text-indent: 1.625rem; text-align: start;"><span style="font-size: 14px;">桃子健康抢抓数字医疗产业发展机遇，结合产业发展的综合需要，整合集团旗下五大服务商，帮助产业链上的企业提供从建设到运营的全生命周期协同服务。经过五年的努力，公司已成为数字医疗产业集群化、配套服务多元化、运营赋能规模化的数字医疗产业综合服务商。</span></p><p style="text-indent: 1.625rem; text-align: start;"><span style="font-size: 14px;">集团全资和控股企业包括成都华府医院、桃子互联网医院、海豚数字医疗产业园、九兴医药、康仁百草堂、桃华科技等9家医疗、医药公司，以全链条的业务布局赋能数字医疗创新企业，并为地方政府提供整体招商、运营、协助监管的落地解决方案。</span></p><p style="text-indent: 1.625rem; text-align: start;"><span style="font-size: 14px;">未来桃子健康将一如既往，当好产业建设的“引领者”，产业落地的“服务生”。</span></p>',
			tenantId: 1300000000001,
			createTime: '2023-11-28 23:15:58',
			updateTime: '2023-11-28 23:16:48',
			createUserId: 1300000000101,
			updateUserId: 1300000000101,
			isDelete: false,
			id: 15234477560133
		}
	];

	onMount(async () => {
		partners = await getParners();
		partners = partners.sort((a, b) => a.id - b.id);
		console.log(partners);
	});
</script>

<div class="content-less bottom-shape text-light center-item text-color position-relative" style="z-index: 0;">
	<img src="assets/image/partner/banner.png" height="37.5rem" width="100%" class="img-fluid" alt="" />

	<div class="container position-absolute" style="width: 46.9375rem;height: 41rem; z-index: 99;top: 50%; left: 17.4375rem; transform: translate(0%, -50%);">
		<div class="position-absolute w-100 text-center" style="top: 36%;">
			<div class="d-flex" style="justify-content: center;">
				<h1 class="gradient-text mx-3">合</h1>
				<h1 class="gradient-text mx-3">作</h1>
				<h1 class="gradient-text mx-3">案</h1>
				<h1 class="gradient-text mx-3">例</h1>
			</div>
			<p class="logo-desc">成就他人&nbsp;&nbsp;&nbsp;成就自己</p>
		</div>
	</div>
</div>

<!-- Start 服务客户 ============================================= -->
<div class="clients-area pb-0" style="padding-top: 5.5rem;">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>战略合作伙伴</h4>
				</div>
			</div>
		</div>
	</div>

	<!-- Start 桃子健康 ============================================= -->
	{#each partners as partner, index}
		{#if index % 2 == 0}
			<div class="works-about-area overflow-hidden" style="background-color: #F7F7F7;">
				<div class="container">
					<div class="company-about-items company-padding">
						<div class="d-flex">
							<div style="width: 34.875rem;">
								<img src={partner.coverUrl} alt="Thumb" width="100%" height="100%" />
							</div>
							<div class="info company-about-info" style="width: 37.5625rem; margin-left: 4.875rem;">
								<h5>{partner.title}</h5>
								<div class="text">
									{@html partner.content}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		{:else}
			<div class="works-about-area overflow-hidden">
				<div class="container">
					<div class="company-about-items company-padding">
						<div class="d-flex justify-content-end">
							<div class="info company-about-info" style="width: 37.6875rem; margin-left: 3.75rem; ">
								<h5>{partner.title}</h5>
								<div class="text">
									{@html partner.content}
								</div>
							</div>

							<div class="" style="width: 34.875rem; margin-left: 4.875rem;">
								<img src={partner.coverUrl} alt="Thumb" width="100%" height="100%" />
							</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	{/each}

</div>
<!-- End 服务客户 -->

<!-- Start 合作伙伴 ============================================= -->
<div class="partner-area default-padding pb-0">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="site-heading text-center">
					<h4>合作伙伴</h4>
				</div>
			</div>
		</div>
	</div>

	<SwiperScoll />
</div>

<style>
	.gradient-text {
		width: 3.4375rem;
		height: 5rem;
		font-size: 3.5rem;
		font-family: Microsoft YaHei UI;
		font-weight: bold;
		color: #ffffff;
		line-height: 5.125rem;
		display: inline-block;
		background: linear-gradient(90deg, rgba(0, 0, 0, 0.1) 0%, rgba(255, 255, 255, 1) 60%);
		-webkit-background-clip: text;
		-moz-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}

	.logo-desc {
		margin: 0 auto;
		width: 25rem;
		height: 1.25rem;
		font-size: 1.375rem;
		font-family: DengXian;
		font-weight: bold;
		letter-spacing: 0.625rem;
		color: #ffffff;
		line-height: 1.6875rem;
	}
	.company-padding {
		padding-top: 4.9rem;
		padding-bottom: 3rem;
	}

	.company-about-info .text {
		margin-top: 1.9375rem;
		line-height: 2rem;
	}
</style>
