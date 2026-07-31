<script lang="ts">
	import type { PageOptions } from '@/pages/router/AuthedPages';
	import { client } from '../../utils/global';
	import Footer from './Footer.svelte';
	import Header from './Header.svelte';
	export let page: PageOptions;
	client.sidebarExpanded.subscribe(expand => {
		const enabled = 'sidebar-enable';
		expand ? document.body.classList.add(enabled) : document.body.classList.remove(enabled);
		const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
		if (width >= 992) {
			expand ? document.body.setAttribute('data-sidebar-size', 'lg') : document.body.setAttribute('data-sidebar-size', 'sm');
		}
	});
</script>

<!-- <TopBar /> -->
<!-- <Sidebar /> -->
<Header />
<slot />
<Footer />
