<script lang="ts">
	import { postFeedBack } from '@/utils/request';

	let map: HTMLDivElement;

	let name;
	let contract;
	let content;

	$: {
		console.log(map?.clientWidth, map?.clientHeight);
	}

	async function handleSubmit() {
		console.log(name, contract, content);
		if (name && contract && content) {
			const ret = await postFeedBack({
				name,
				contract,
				content
			});
			if (ret.code === 200) {
				alert('提交成功');
			} else {
				alert(ret.message);
			}
		} else {
			alert('请填写完整信息！');
		}
	}
</script>

<!-- Start 联系我们 ============================================= -->
<div class="contact-area overflow-hidden" style="padding-top: 5rem;padding-bottom: 4.8rem">
	<div class="container">
		<div class="row">
			<div class="col-lg-8 offset-lg-2">
				<div class="index-heading text-center">
					<h4>留下联系方式</h4>
					<h4>免费获得解决方案</h4>
				</div>
			</div>
		</div>
	</div>

	<div class="container mt-5 bottom-less">
		<div class="d-flex">
			<div class="content-container p-4">
				<div class="heading text-center">
					<p style="color: #222222;font-size: 1rem;margin-top: 2rem;">留言</p>
				</div>
				<form class="contact-form">
					<div class="row">
						<div class="col-lg-12">
							<div class="form-group">
								<label for="name"><span class="red-dot">*</span> 姓名</label>
								<input class="form-control" id="name" bind:value={name} name="name" placeholder="请输入姓名" type="text" />
								<span class="alert-error" />
							</div>
						</div>
					</div>

					<div class="row">
						<div class="col-lg-12">
							<div class="form-group">
								<label for="phone"> <span class="red-dot">*</span> 联系方式</label>
								<input class="form-control" id="phone" name="phone" bind:value={contract} placeholder="请输入联系方式" type="text" />
								<span class="alert-error" />
							</div>
						</div>
					</div>

					<div class="row">
						<div class="col-lg-12">
							<div class="form-group">
								<label for="comments"><span class="red-dot">*</span> 留言</label>
								<input class="form-control" id="comments" name="comments" bind:value={content} placeholder="有任何请留言" type="text" /><span
									class="alert-error" />
							</div>
						</div>
					</div>

					<div class="row mt-4">
						<div class="col-lg-12"><button class="w-100 btn-sm btn-primary" on:click|preventDefault={handleSubmit}>提交留言</button></div>
					</div>
					<!-- Alert Message -->
					<div class="col-md-12 alert-notification">
						<div id="message" class="alert-msg" />
					</div>
				</form>
			</div>

			<div class="map-container" bind:this={map}>
				{#if map?.clientHeight && map?.clientWidth}
					<iframe
						class="index-map"
						src={`https://lbs.amap.com/tools/showmap?1_${map?.clientWidth}_${map?.clientHeight}_104.100000_30.500000&=%E5%AE%A2%E6%88%B7%E4%BC%81%E4%B8%9A&=%E5%9C%B0%E5%9D%80&=&`} />
				{/if}
			</div>
		</div>
	</div>
</div>

<style scoped>
	.contact-area {
		position: relative;
		z-index: 1;
	}

	.content-container {
		width: 39.8125rem;
		height: 32.4375rem;
		background: #ffffff;
		box-shadow: 0px 0px 16px 2px rgba(99, 104, 108, 0.2);
	}
	.map-container {
		margin-left: 1.41%;
		width: 45rem !important;
		height: 32.4375rem;
	}
</style>
