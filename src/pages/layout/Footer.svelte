<footer>
	<div class="container footer-top">
		<div class="footer-brand">
			<img src="assets/image/logo.png" alt="Logo" class="footer-logo" />
			<p class="footer-desc text-muted">
				企业一句话简介。这里是【你的企业愿景】。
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
			<p><span class="text-muted">电话：</span>【你的联系电话】</p>
			<p><span class="text-muted">邮箱：</span>contact@example.com</p>
			<p><span class="text-muted">地址：</span>【你的公司地址】</p>
		</div>

		<div class="footer-col">
			<h4>关注我们</h4>
			<img src="assets/image/wechat.png" alt="微信" class="qr" />
			<p class="text-muted qr-label">微信公众号</p>
		</div>
	</div>

	<div class="footer-bottom">
		<div class="container between">
			<span>© 【年份】 企业名称. All rights reserved.</span>
			<a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">【你的ICP备案号】</a>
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
