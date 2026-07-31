<script lang="ts">
	// 核心服务数据（【占位】 替换为你自己的服务）
	const services = [
		{
			icon: '🚀',
			title: '【服务一：数字化解决方案】',
			desc: '【在这里描述你的第一项核心服务，说明它解决了什么问题、带来了什么价值。保持一两句话即可。】'
		},
		{
			icon: '⚙️',
			title: '【服务二：产品研发与定制】',
			desc: '【在这里描述你的第二项核心服务，说明它的特色与优势。】'
		},
		{
			icon: '🤝',
			title: '【服务三：运营与支持】',
			desc: '【在这里描述你的第三项核心服务，说明它如何为客户提供持续价值。】'
		},
		{
			icon: '📊',
			title: '【服务四：数据分析】',
			desc: '【在这里描述你的第四项核心服务。】'
		},
		{
			icon: '🔒',
			title: '【服务五：安全保障】',
			desc: '【在这里描述你的第五项核心服务。】'
		},
		{
			icon: '🌐',
			title: '【服务六：全球服务】',
			desc: '【在这里描述你的第六项核心服务。】'
		}
	];

	const stats = [
		{ value: '【12】', label: '【年行业经验】' },
		{ value: '【500】', label: '【服务客户】' },
		{ value: '【98】', label: '【%客户满意】' },
		{ value: '【24/7】', label: '【技术支持】' }
	];
</script>

<!-- ============ Hero ============ -->
<section class="hero">
	<div class="container hero-inner">
		<div class="hero-content">
			<span class="badge badge-soft hero-badge">【行业领域】</span>
			<h1 class="hero-title">让【业务方向】更简单</h1>
			<p class="hero-subtitle">
				【企业一句话介绍】
			</p>
			<div class="hero-actions">
				<a href="#/contact" class="btn btn-primary">联系我们</a>
				<a href="#/about-us" class="btn btn-outline">了解更多</a>
			</div>
		</div>
		<div class="hero-visual">
			<div class="hero-card card">
				<div class="hero-card-top">
					<span class="badge badge-soft">核心优势</span>
				</div>
				<ul class="hero-list">
						<li><span class="tick">✓</span> 【优势一专业团队】</li>
						<li><span class="tick">✓</span> 【优势二成熟方案】</li>
						<li><span class="tick">✓</span> 【优势三完善售后】</li>
						<li><span class="tick">✓</span> 【优势四快速响应】</li>
				</ul>
			</div>
		</div>
	</div>
</section>

<!-- ============ 数据统计 ============ -->
<section class="section-soft section">
	<div class="container">
		<div class="grid grid-4 stats">
			{#each stats as s}
				<div class="stat">
					<div class="stat-value text-primary">{s.value}</div>
					<div class="stat-label text-secondary">{s.label}</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ 核心服务 ============ -->
<section class="section">
	<div class="container">
		<div class="text-center">
			<h2 class="section-title">我们的服务</h2>
				<p class="section-subtitle mx-auto">【服务体系概括】</p>
		</div>
		<div class="grid grid-3">
			{#each services as s}
				<div class="card service-card">
					<div class="service-icon">{s.icon}</div>
					<h3 class="service-title">{s.title}</h3>
					<p class="service-desc text-secondary">{s.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ 关于公司 ============ -->
<section class="section-soft section">
	<div class="container about-grid">
		<div>
			<span class="badge badge-soft mb-3">关于我们</span>
			<h2 class="section-title">【公司名称】 — 【一句话定位】</h2>
				<p class="text-secondary about-desc">
					【公司详细介绍】
				</p>
				<p class="text-secondary about-desc">
					【使命愿景补充】
				</p>
			<a href="#/about-us" class="btn btn-primary">了解更多 →</a>
		</div>
		<div class="about-visual">
			<div class="about-image-placeholder">🖼️ 公司图片</div>
		</div>
	</div>
</section>

<!-- ============ CTA ============ -->
<section class="section">
	<div class="container">
		<div class="cta card text-center">
			<h2 class="cta-title">准备好开始合作了吗？</h2>
			<p class="cta-subtitle text-secondary">联系我们，获取专属【解决方案】方案</p>
			<div class="cta-actions">
				<a href="#/contact" class="btn btn-primary">立即咨询</a>
				<a href="#/partner" class="btn btn-ghost">查看案例</a>
			</div>
		</div>
	</div>
</section>

<style scoped>
	/* ---------- Hero ---------- */
	.hero {
		position: relative;
		overflow: hidden;
		background:
			radial-gradient(ellipse 60% 50% at 20% 10%, rgba(79, 70, 229, 0.12), transparent),
			radial-gradient(ellipse 50% 40% at 90% 90%, rgba(14, 165, 233, 0.1), transparent),
			linear-gradient(180deg, var(--bg-soft), var(--bg));
		padding: var(--space-8) 0;
	}

	.hero-inner {
		display: grid;
		grid-template-columns: 1.2fr 1fr;
		gap: var(--space-8);
		align-items: center;
		min-height: 520px;
	}

	.hero-badge {
		margin-bottom: var(--space-4);
	}

	.hero-title {
		font-size: clamp(2.2rem, 5vw, 3.2rem);
		margin-bottom: var(--space-4);
	}

	.hero-subtitle {
		color: var(--text-secondary);
		font-size: 1.1rem;
		line-height: 1.8;
		margin-bottom: var(--space-6);
		max-width: 520px;
	}

	.hero-actions {
		display: flex;
		gap: var(--space-4);
	}

	.hero-card {
		padding: var(--space-6);
		box-shadow: var(--shadow-lg);
	}

	.hero-card-top {
		margin-bottom: var(--space-5);
	}

	.hero-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.hero-list li {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3) 0;
		border-bottom: 1px solid var(--border);
		font-weight: 500;
	}

	.hero-list li:last-child {
		border-bottom: none;
	}

	.tick {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: rgba(79, 70, 229, 0.1);
		color: var(--primary);
		font-size: 0.75rem;
		flex-shrink: 0;
	}

	/* ---------- 统计 ---------- */
	.stats {
		text-align: center;
	}

	.stat-value {
		font-size: 2.2rem;
		font-weight: 800;
		letter-spacing: -0.02em;
	}

	.stat-label {
		margin-top: var(--space-2);
		font-size: 0.95rem;
	}

	/* ---------- 服务 ---------- */
	.service-card {
		text-align: center;
	}

	.service-icon {
		font-size: 2.2rem;
		margin-bottom: var(--space-4);
	}

	.service-title {
		font-size: 1.15rem;
		margin-bottom: var(--space-3);
	}

	.service-desc {
		font-size: 0.92rem;
		line-height: 1.8;
	}

	/* ---------- 关于 ---------- */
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

	/* ---------- CTA ---------- */
	.cta {
		padding: var(--space-8);
		background: linear-gradient(135deg, var(--primary), var(--primary-light));
		color: #fff;
		border: none;
	}

	.cta .cta-subtitle {
		color: rgba(255, 255, 255, 0.85) !important;
	}

	.cta-actions {
		display: flex;
		justify-content: center;
		gap: var(--space-4);
		margin-top: var(--space-6);
	}

	.cta .btn-primary {
		background: #fff;
		color: var(--primary);
	}

	.cta .btn-primary:hover {
		background: var(--bg-soft);
		color: var(--primary-dark);
	}

	.cta .btn-ghost {
		color: #fff;
		border: 1.5px solid rgba(255, 255, 255, 0.4);
	}

	.cta .btn-ghost:hover {
		background: rgba(255, 255, 255, 0.1);
		color: #fff;
	}

	@media (max-width: 768px) {
		.hero-inner,
		.about-grid {
			grid-template-columns: 1fr;
		}
		.hero {
			padding: var(--space-7) 0;
		}
	}
</style>
