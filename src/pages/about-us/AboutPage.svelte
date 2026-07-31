<script lang="ts">
	// 公司数据（【占位】 替换为你自己的内容）
	const achievements = [
		{ icon: '📈', value: '【15】', label: '【年行业深耕】' },
		{ icon: '🤝', value: '【300】', label: '【服务客户数量】' },
		{ icon: '🏅', value: '【50】', label: '【荣誉资质数量】' }
	];

	const values = [
		{ icon: '🤝', title: '【核心价值观一】', desc: '【核心价值观一描述】' },
		{ icon: '🚀', title: '【核心价值观二】', desc: '【核心价值观二描述】' },
		{ icon: '💡', title: '【核心价值观三】', desc: '【核心价值观三描述】' }
	];
</script>

<!-- ============ 页面标题 ============ -->
<section class="page-header">
	<div class="container text-center">
		<span class="badge badge-soft mb-3">关于我们</span>
		<h1 class="page-title">关于【公司名称】</h1>
		<p class="section-subtitle mx-auto">【公司一句话介绍】</p>
	</div>
</section>

<!-- ============ 公司简介 ============ -->
<section class="section">
	<div class="container about-grid">
		<div>
			<span class="badge badge-soft mb-3">公司简介</span>
			<h2 class="section-title">【公司名称】</h2>
			<p class="text-secondary about-desc">【发展历程介绍】</p>
			<p class="text-secondary about-desc">【业务范围与核心优势】</p>
			<a href="#/contact" class="btn btn-primary">联系我们 →</a>
		</div>
		<div class="about-visual">
			<div class="about-image-placeholder">🖼️ 【公司图片】</div>
		</div>
	</div>
</section>

<!-- ============ 数据 / 荣誉 ============ -->
<section class="section-soft section">
	<div class="container">
		<div class="text-center">
			<h2 class="section-title">数据与荣誉</h2>
			<p class="section-subtitle mx-auto">【数据荣誉展示说明】</p>
		</div>
		<div class="grid grid-3">
			{#each achievements as item}
				<div class="card achievement-card">
					<div class="achievement-icon">{item.icon}</div>
					<div class="achievement-value text-primary">{item.value}</div>
					<div class="achievement-label text-secondary">{item.label}</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ 核心价值观 ============ -->
<section class="section">
	<div class="container">
		<div class="text-center">
			<h2 class="section-title">核心价值观</h2>
			<p class="section-subtitle mx-auto">【价值观整体介绍】</p>
		</div>
		<div class="grid grid-3">
			{#each values as value}
				<div class="card value-card">
					<div class="value-icon">{value.icon}</div>
					<h3 class="value-title">{value.title}</h3>
					<p class="value-desc text-secondary">{value.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<style scoped>
	/* ---------- 页面标题 ---------- */
	.page-header {
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 60% 50% at 20% 10%, rgba(79, 70, 229, 0.12), transparent),
			radial-gradient(ellipse 50% 40% at 90% 90%, rgba(14, 165, 233, 0.1), transparent),
			linear-gradient(180deg, var(--bg-soft), var(--bg));
		padding: var(--space-8) 0 var(--space-7);
	}

	.page-title {
		font-size: clamp(2rem, 5vw, 3rem);
		margin-bottom: var(--space-3);
	}

	/* ---------- 公司简介 ---------- */
	.about-grid {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: var(--space-8);
		align-items: center;
	}

	.about-desc {
		line-height: 1.9;
		margin-bottom: var(--space-4);
	}

	.about-visual {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.about-image-placeholder {
		width: 100%;
		aspect-ratio: 4/3;
		border-radius: var(--radius-lg);
		background: var(--bg-muted);
		border: 2px dashed var(--border);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.1rem;
		color: var(--text-muted);
	}

	/* ---------- 数据 / 荣誉 ---------- */
	.achievement-card {
		text-align: center;
		padding: var(--space-7) var(--space-6);
	}

	.achievement-icon {
		font-size: 2.2rem;
		margin-bottom: var(--space-4);
	}

	.achievement-value {
		font-size: 2.2rem;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.achievement-label {
		margin-top: var(--space-2);
		font-size: 0.95rem;
	}

	/* ---------- 核心价值观 ---------- */
	.value-card {
		text-align: center;
	}

	.value-icon {
		width: 56px;
		height: 56px;
		border-radius: var(--radius-full);
		background: rgba(79, 70, 229, 0.1);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 1.6rem;
		margin: 0 auto var(--space-4);
	}

	.value-title {
		font-size: 1.15rem;
		margin-bottom: var(--space-3);
	}

	.value-desc {
		font-size: 0.92rem;
		line-height: 1.8;
	}

	@media (max-width: 768px) {
		.about-grid {
			grid-template-columns: 1fr;
		}
		.page-header {
			padding: var(--space-7) 0 var(--space-6);
		}
	}
</style>
