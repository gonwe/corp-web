<script lang="ts">
	let map: HTMLDivElement;

	$: {
		console.warn(map?.clientWidth, map?.clientHeight);
	}
</script>

<!-- Start Banner ============================================= -->
<div class="content-less bottom-shape text-light center-item text-color position-relative" style="z-index: 0;">
	<img src="assets/image/contact/join-us.png" height="37.5rem" width="100%" class="img-fluid" alt="" />
	<!-- <div
		class="container position-absolute"
		style="width: 46.9375rem;height: 34.375rem; z-index: 99;top: 50%; left: 50%; transform: translate(-50%, -50%);display: flex;
		justify-content: center;">
		<div class="position-absolute text-center" style="top: 36%; ">
			<div class="box position-relative">
				<img src="assets/image/contact/border.png" alt="" />
				<div class="box-1">
					<div>合作共赢</div>
				</div>
				<div class="box-2">
					<div class="jia">加</div>
					<div class="ru">入</div>
					<div class="wo">我</div>
					<div class="men">们</div>
				</div>
			</div>
			<p class="logo-desc text-center">
				打造全国区域性连锁医药企业，打通全产业链零售终端市场，多渠道、多元 化经营策略提升顾客粘性，实现医药产业健康发展的闭环。
			</p>
		</div>
	</div> -->
</div>

<!-- Start 联系我们 ============================================= -->
<div class="contact-area pt-0 mt-0 pb-4" style="background-color: #F7F7F7;">
	<div class="container p-2 pt-0" style="background: #fff;border-radius: 1.1875rem;position: relative;top: -3.6875rem;">
		<div class="works-about-area overflow-hidden">
			<div class="company-about-items company-padding pt-5">
				<div class="align-center">
					<div class="info" style="width: 100%;">
						<h5>联系我们</h5>

						<div class="row" style="padding-left: 9rem; margin-top:4.1875rem">
							<div class="col-6 item">
								<div>
									<h5 class="mt-1 mb-1 name-title" style=" line-height: 32.0.3125rem;">
										<img src="assets/image/contact/adress.png" alt="" />
										地址
									</h5>
									<p style="font-size: 0.875rem;">四川省资阳市雁江区外环路西三段139号1号楼5A04号</p>
								</div>

								<div style="margin-top: 3.9375rem;">
									<h5 class="mt-1 mb-1 name-title" style=" line-height: 32.0.3125rem;">
										<img src="assets/image/contact/phone.png" alt="" />
										电话
									</h5>
									<p style="font-size: 0.875rem;">028-26222228</p>
								</div>
							</div>
							<div class="col-6 item">
								<div>
									<h5 class="mt-1 mb-1 name-title" style=" line-height: 32.0.3125rem;">
										<img src="assets/image/contact/mailbox.png" alt="" />
										邮编
									</h5>
									<p style="font-size: 0.875rem;">641300</p>
								</div>
								<div style="margin-top: 3.9375rem;">
									<h5 class="mt-1 mb-1 name-title" style=" line-height: 32.0.3125rem;">
										<img src="assets/image/contact/email.png" alt="" />
										邮箱号
									</h5>
									<p style="font-size: 0.875rem;">contact@example.com</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<div style="height: 38.625rem;width:100%;margin: 0 auto;margin-bottom: 1.125rem" bind:this={map}>
			{#if map?.clientHeight && map?.clientWidth}
				<!-- svelte-ignore a11y-missing-attribute -->
				<iframe
					src={`https://lbs.amap.com/tools/showmap?1_${map?.clientWidth}_${map?.clientHeight}_104.608116_30.073528&=%E5%92%8C%E6%B3%B0%E5%A0%82%E5%8C%BB%E8%8D%AF%E7%A7%91%E6%8A%80%E9%9B%86%E5%9B%A2&=%E5%9B%9B%E5%B7%9D%E7%9C%81%E8%B5%84%E9%98%B3%E5%B8%82%E9%9B%81%E6%B1%9F%E5%8C%BA%E5%A4%96%E7%8E%AF%E8%B7%AF%E8%A5%BF%E4%B8%89%E6%AE%B5139%E5%8F%B71%E5%8F%B7%E6%A5%BC5A04%E5%8F%B7&=&=028-26222228&=`} />
			{/if}
		</div>
	</div>
</div>

<style>
	.box {
		width: 30.8125rem;
		height: 7.1875rem;
		/* background: rgba(255, 255, 255, 0); */
		/* border: 0.375rem solid #FFFFFF; */
	}

	.box-1 {
		position: absolute;
		top: -1.3125rem;
		left: 10.3125rem;
		margin: 0 auto;
		/* transform: translate(50%, 0); */
		width: 10.125rem;
		height: 2.625rem;
		background: #0830ac;
		border-radius: 0.3125rem;
	}

	.box-1 div {
		/* height: 1.5625rem; */
		font-size: 1.6875rem;
		font-family: Source Han Sans CN;
		font-weight: 400;
		color: #ffffff;
		line-height: 2.625rem;
		text-align: center;
		text-shadow: -0.125rem 0.3125rem 2.0625rem rgba(25, 45, 98, 0.21);
	}

	.logo-desc {
		margin: 0 auto;
		width: 25.5rem;
		height: 2rem;
		font-size: 0.75rem;
		font-family: Adobe Heiti Std;
		font-weight: normal;
		color: #ffffff;
		line-height: 1.1875rem;
		margin-top: 2.375rem;
	}

	.box-2 {
		display: flex;
		position: absolute;
		top: 4.5rem;
		left: 3rem;
	}

	.box-2 div {
		font-family: FZDaBiaoSong-B06S;
		font-weight: 400;
		color: #ffffff;
		text-shadow: -0.125rem 0.3125rem 2.0625rem rgba(25, 45, 98, 0.21);
		position: absolute;
	}

	.jia {
		margin-top: 0.25rem;
		width: 7rem;
		height: 7rem;
		font-size: 8rem;
		line-height: 1.75rem;
	}

	.ru {
		left: 11rem;
		position: absolute;
		width: 6.875rem;
		height: 6.125rem;
		font-size: 10.875rem;
		line-height: 1.5625rem;
	}

	.wo {
		position: absolute;
		left: 14.5rem;
		width: 5.0625rem;
		height: 5.0625rem;
		font-size: 5.375rem;
		line-height: 3.75rem;
	}

	.men {
		position: absolute;
		left: 31.0625rem;
		width: 4.8125rem;
		height: 5rem;
		font-size: 5.375rem;
		line-height: 3.75rem;
	}
	iframe {
		display: block;
		height: 100%;
		width: 100%;
		/* min-height: 25rem;
		position: relative;
		width: 100%;
		z-index: 1;
		padding: 0.9375rem;
		box-shadow: 0 0.3125rem 1.875rem 0 rgba(214, 215, 216, 0.57); */
	}

	.name-title {
		font-size: 1.25rem;
		font-family: Source Han Sans CN Medium;
		font-weight: 500;
		color: #222222;
		line-height: 2.0625rem;
	}
	.name-title img {
		vertical-align: middle;
	}
</style>
