<script lang="ts">
	import { client } from '@/utils/global';
	console.log(client.location.value.location);
</script>

<header>
	<nav class="position-absolute navigation-area">
		<div class="d-flex align-center" style=" justify-content: space-between; ">
			<div class="navbar-header">
				<img src="assets/image/logo.png" class="logo" alt="Logo" width="100%" height="100%" />
			</div>
			<ul class="navigation d-flex font-size-22" style="margin-top: 0.3rem;">
				<li><a href="#/" style="margin-left: 0;" class={client.location.value.location === '/' ? 'active' : ''}>首页</a></li>
				<li><a href="#/partner" class={client.location.value.location === '/partner' ? 'active' : ''}>合作案例</a></li>
				<li><a href="#/news" class={client.location.value.location.includes('news') ? 'active' : ''}>新闻动态</a></li>
				<li><a href="#/about-us" class={client.location.value.location === '/about-us' ? 'active' : ''}>关于我们</a></li>
				<li><a href="#/contact" class={client.location.value.location === '/contact' ? 'active' : ''}>联系我们</a></li>
			</ul>
		</div>
	</nav>
</header>

<style scoped>
	header {
		/* margin: 0 auto;
		height: 5rem;
		background: black; */
		display: flex;
		justify-content: center;
	}
	nav {
		width: 81.25rem;
		margin-right: auto;
		margin-left: auto;
		/* margin: 0 auto; */
	}

	/* navigation */

	.navigation-area {
		margin-top: 1.269rem;
		z-index: 99;
	}

	.navigation > li > a {
		font-size: 0.875rem;
		color: white;
		position: relative;
		display: block;
		padding: 0rem;
		margin-left: 2.65rem;
		font-weight: normal;
	}

	.navigation > li > a:hover {
		color: #65a1fd;
	}

	.navigation > li > .active {
		color: #65a1fd;
	}

	.navigation > li > a:hover:before {
		background: #65a1fd none repeat scroll 0 0;
		bottom: -0.1rem;
		content: '';
		height: 0.11rem;
		left: 50%;
		border-radius: 0.625rem;
		margin-left: -0.68rem;
		position: absolute;
		width: 1.4rem;
	}

	.navigation > li > .active::before {
		background: #65a1fd none repeat scroll 0 0;
		bottom: -0.1rem;
		content: '';
		height: 0.11rem;
		left: 50%;
		border-radius: 0.625rem;
		margin-left: -0.68rem;
		position: absolute;
		width: 1.4rem;
	}

	.navbar-header {
		width: 13.125rem;
		height: 2.0625rem;
	}
</style>
