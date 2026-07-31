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
						src={`https://lbs.amap.com/tools/showmap?1_${map?.clientWidth}_${map?.clientHeight}_104.608116_30.073528&=%E5%92%8C%E6%B3%B0%E5%A0%82%E5%8C%BB%E8%8D%AF%E7%A7%91%E6%8A%80%E9%9B%86%E5%9B%A2&=%E5%9B%9B%E5%B7%9D%E7%9C%81%E8%B5%84%E9%98%B3%E5%B8%82%E9%9B%81%E6%B1%9F%E5%8C%BA%E5%A4%96%E7%8E%AF%E8%B7%AF%E8%A5%BF%E4%B8%89%E6%AE%B5139%E5%8F%B71%E5%8F%B7%E6%A5%BC5A04%E5%8F%B7&=&=028-26222228&=`} />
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
