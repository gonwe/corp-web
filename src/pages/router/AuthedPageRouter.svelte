<script lang="ts">
	import MainLayout from '@/pages/layout/MainLayout.svelte';
	import { client } from '@/utils/global';
	import { onMount } from 'svelte';
	import type { RouteDefinition, RouteDetail } from 'svelte-spa-router';
	import Router from 'svelte-spa-router';
	import { AuthedPages, type PageOptions } from './AuthedPages';

	export let params: Record<string, any> = {};

	const routes: RouteDefinition = {};

	for (const route of Object.getOwnPropertyNames(AuthedPages)) {
		routes[route] = AuthedPages[route].component;
	}

	let page: PageOptions = null;
	const onPageChanged = (location: RouteDetail) => {
		if ((location.route as string) in AuthedPages) {
			page = AuthedPages[location.route as string];
			document.title = `${page.title}-和泰堂医药科技集团`;
		}
	};

	client.location.subscribe(onPageChanged);

	onMount(() => {
		onPageChanged(client.location.value);
	});
</script>

<MainLayout {page}>
	<Router {routes} />
</MainLayout>
