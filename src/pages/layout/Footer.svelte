<script lang="ts">
	import { config } from '@/generated/config';
</script>

<footer>
	<div class="container footer-top">
		<div class="footer-brand">
			<img src={config.site.logo} alt="Logo" class="footer-logo" />
			<p class="footer-desc text-muted">
				{config.company.vision}
			</p>
		</div>

		<div class="footer-col">
			<h4>导航</h4>
			<a href="#/">首页</a>
			<a href="#/partner">合作案例</a>
			<a href="#/news">新闻动态</a>
			<a href="#/about-us">关于我们</a>
		</div>

		<div class="footer-col">
			<h4>联系我们</h4>
			<p><span class="text-muted">电话：</span>{config.contact.phone}</p>
			<p><span class="text-muted">邮箱：</span>{config.contact.email}</p>
			<p><span class="text-muted">地址：</span>{config.contact.address}</p>
		</div>

		<div class="footer-col">
			<h4>关注我们</h4>
			<img src={config.contact.qrcode} alt="微信" class="qr" />
			<p class="text-muted qr-label">{config.contact.qrcode_label}</p>
		</div>
	</div>

	<div class="footer-bottom">
		<div class="container between">
			<span>© {config.site.copyright_year} {config.site.company_name}. All rights reserved.</span>
			<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">{config.site.icp}</a>
		</div>
	</div>
</footer>

<style scoped>
	footer {
		background: var(--text);
		color: #e2e8f0;
	}

	.footer-top {
		display: grid;
		grid-template-columns: 2fr 1fr 1.4fr 1fr;
		gap: var(--space-7);
		padding-top: var(--space-7);
		padding-bottom: var(--space-7);
	}

	.footer-logo {
		height: 36px;
		width: auto;
		margin-bottom: var(--space-4);
		filter: brightness(0) invert(1);
	}

	.footer-desc {
		font-size: 0.9rem;
		line-height: 1.8;
		max-width: 280px;
	}

	.footer-col h4 {
		color: #fff;
		font-size: 1rem;
		margin-bottom: var(--space-4);
	}

	.footer-col a,
	.footer-col p {
		display: block;
		color: #cbd5e1;
		font-size: 0.9rem;
		margin-bottom: var(--space-3);
		text-decoration: none;
		line-height: 1.6;
	}

	.footer-col a:hover {
		color: #fff;
	}

	.qr {
		width: 100px;
		height: 100px;
		border-radius: var(--radius);
		background: #fff;
		padding: 6px;
	}

	.qr-label {
		font-size: 0.85rem;
		margin-top: var(--space-2);
	}

	.footer-bottom {
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		padding: var(--space-4) 0;
		font-size: 0.85rem;
		color: #94a3b8;
	}

	.footer-bottom a {
		color: #94a3b8;
	}

	.footer-bottom a:hover {
		color: #fff;
	}

	@media (max-width: 768px) {
		.footer-top {
			grid-template-columns: 1fr;
			gap: var(--space-6);
		}
		.footer-bottom .container {
			flex-direction: column;
			gap: var(--space-2);
			text-align: center;
		}
	}
</style>
