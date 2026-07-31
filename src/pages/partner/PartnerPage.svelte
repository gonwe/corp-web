<script lang="ts">
	import { config } from '@/generated/config';
	import type { FlowItem } from '@/generated/config';

	const partners: string[] = config.partner.clients;
	const steps: FlowItem[] = config.partner.flow;
</script>

<!-- ============ 页面标题 ============ -->
<section class="page-header">
	<div class="container text-center">
		<span class="badge badge-soft mb-3">合作伙伴</span>
		<h1 class="page-title">合作案例</h1>
		<p class="section-subtitle mx-auto">{config.partner.intro}</p>
	</div>
</section>

<!-- ============ 合作伙伴 logo 墙 ============ -->
<section class="section">
	<div class="container">
		<div class="text-center">
			<h2 class="section-title">战略合作伙伴</h2>
			<p class="section-subtitle mx-auto">{config.partner.list_intro}</p>
		</div>
		<div class="grid grid-4">
			{#each partners as name}
				<div class="logo-card card">
					<span class="logo-name">{name}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ============ 合作流程 ============ -->
<section class="section-soft section">
	<div class="container">
		<div class="text-center">
			<h2 class="section-title">合作流程</h2>
			<p class="section-subtitle mx-auto">{config.partner.flow_intro}</p>
		</div>
		<div class="grid grid-4">
			{#each steps as step, index}
				<div class="card step-card">
					<div class="step-number">{String(index + 1).padStart(2, '0')}</div>
					<div class="step-icon">{step.icon}</div>
					<h3 class="step-title">{step.title}</h3>
					<p class="step-desc text-secondary">{step.desc}</p>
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

	/* ---------- logo 墙 ---------- */
	.logo-card {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 120px;
		padding: var(--space-5);
		background: var(--bg-soft);
		text-align: center;
	}

	.logo-name {
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	/* ---------- 合作流程 ---------- */
	.step-card {
		text-align: center;
	}

	.step-number {
		font-size: 0.85rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--primary);
		margin-bottom: var(--space-3);
	}

	.step-icon {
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

	.step-title {
		font-size: 1.15rem;
		margin-bottom: var(--space-3);
	}

	.step-desc {
		font-size: 0.92rem;
		line-height: 1.8;
	}

	@media (max-width: 768px) {
		.page-header {
			padding: var(--space-7) 0 var(--space-6);
		}
	}
</style>
