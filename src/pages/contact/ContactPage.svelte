<script lang="ts">
	import { config } from '@/generated/config';

	let name = '';
	let contract = '';
	let content = '';
	let submitted = false;

	function onSubmit(e: Event) {
		e.preventDefault();
		// 【接入后端后在此调用 postFeedBack API】
		submitted = true;
	}
</script>

<section class="page-hero">
	<div class="container text-center">
		<span class="badge badge-soft mb-3">联系我们</span>
		<h1 class="page-title">联系我们</h1>
		<p class="section-subtitle mx-auto">{config.contact.welcome}</p>
	</div>
</section>

<section class="section">
	<div class="container contact-grid">
		<!-- 联系信息 -->
		<div>
			<h2 class="section-title">联系方式</h2>
			<div class="info-card card">
					<div class="info-item">
						<span class="info-icon">📍</span>
						<div>
							<div class="info-label text-muted">公司地址</div>
							<div class="info-value">{config.contact.address}</div>
						</div>
					</div>
					<div class="info-item">
						<span class="info-icon">📞</span>
						<div>
							<div class="info-label text-muted">联系电话</div>
							<div class="info-value">{config.contact.phone}</div>
						</div>
					</div>
					<div class="info-item">
						<span class="info-icon">✉️</span>
						<div>
							<div class="info-label text-muted">电子邮箱</div>
							<div class="info-value">{config.contact.email}</div>
						</div>
					</div>
					<div class="info-item">
						<span class="info-icon">🕘</span>
						<div>
							<div class="info-label text-muted">工作时间</div>
							<div class="info-value">{config.contact.worktime}</div>
						</div>
					</div>
			</div>
		</div>

		<!-- 联系表单 -->
		<div>
			<h2 class="section-title">给我们留言</h2>
			{#if submitted}
				<div class="card success-card text-center">
					<div class="success-icon">✅</div>
					<h3>提交成功</h3>
					<p class="text-secondary">感谢您的留言，我们会尽快与您联系！</p>
					<button class="btn btn-outline mt-4" on:click={() => (submitted = false)}>再发一条</button>
				</div>
			{:else}
				<form class="card contact-form" on:submit={onSubmit}>
					<label>
						<span class="label-text">姓名</span>
						<input type="text" placeholder="请输入您的姓名" bind:value={name} required />
					</label>
					<label>
						<span class="label-text">联系方式</span>
						<input type="text" placeholder="电话或邮箱" bind:value={contract} required />
					</label>
					<label>
						<span class="label-text">留言内容</span>
						<textarea placeholder="请输入您想咨询的内容" rows="5" bind:value={content} required></textarea>
					</label>
					<button type="submit" class="btn btn-primary btn-block">提交留言</button>
				</form>
			{/if}
		</div>
	</div>
</section>

<section class="section-soft section">
	<div class="container">
		{#if config.contact.map_iframe}
			<div class="map-embed">
				{@html config.contact.map_iframe}
			</div>
		{:else}
			<div class="map-placeholder">
				<div class="map-icon">🗺️</div>
				<h3>地图占位</h3>
				<p class="text-secondary">在此处嵌入你们公司的地图位置</p>
				<p class="map-hint text-muted">
					使用示例：&lt;iframe src="https://lbs.amap.com/tools/showmap?1_宽_高_经度_纬度&amp;公司名&amp;地址"&gt;&lt;/iframe&gt;
				</p>
			</div>
		{/if}
	</div>
</section>

<style scoped>
	.page-hero {
		background: linear-gradient(180deg, var(--bg-soft), var(--bg));
		padding: var(--space-8) 0 var(--space-6);
	}

	.page-title {
		font-size: 2.4rem;
		margin-bottom: var(--space-3);
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-7);
		align-items: start;
	}

	.info-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.info-item {
		display: flex;
		align-items: flex-start;
		gap: var(--space-4);
	}

	.info-icon {
		font-size: 1.4rem;
		width: 48px;
		height: 48px;
		border-radius: var(--radius);
		background: rgba(79, 70, 229, 0.08);
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.info-label {
		font-size: 0.8rem;
		margin-bottom: var(--space-1);
	}

	.info-value {
		font-weight: 500;
	}

	/* 表单 */
	.contact-form {
		display: flex;
		flex-direction: column;
		gap: var(--space-4);
	}

	.contact-form label {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.label-text {
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--text-secondary);
	}

	.contact-form input,
	.contact-form textarea {
		padding: 12px 16px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		font-family: inherit;
		font-size: 0.95rem;
		transition: border-color 0.2s, box-shadow 0.2s;
	}

	.contact-form input:focus,
	.contact-form textarea:focus {
		outline: none;
		border-color: var(--primary);
		box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
	}

	.btn-block {
		width: 100%;
		margin-top: var(--space-2);
	}

	.success-card {
		padding: var(--space-8);
	}

	.success-icon {
		font-size: 3rem;
		margin-bottom: var(--space-4);
	}

	/* 地图嵌入 */
	.map-embed {
		border-radius: var(--radius-lg);
		overflow: hidden;
	}

	.map-embed iframe {
		width: 100%;
		min-height: 320px;
		border: 0;
		display: block;
	}

	/* 地图占位 */
	.map-placeholder {
		min-height: 320px;
		border-radius: var(--radius-lg);
		border: 2px dashed var(--border);
		background: var(--bg);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: var(--space-6);
	}

	.map-icon {
		font-size: 3rem;
		margin-bottom: var(--space-4);
	}

	.map-placeholder h3 {
		font-size: 1.2rem;
		margin-bottom: var(--space-2);
	}

	.map-hint {
		font-size: 0.8rem;
		margin-top: var(--space-4);
		max-width: 480px;
		line-height: 1.6;
		word-break: break-all;
	}

	@media (max-width: 768px) {
		.contact-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
