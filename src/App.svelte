<script lang="ts">
	import { AuthedPages } from '@/pages/router/AuthedPages';
	import AuthedPageRouter from '@/pages/router/AuthedPageRouter.svelte';
	import NotFound from '@/pages/router/NotFound.svelte';
	import type { SvelteComponent } from 'svelte';
	import Router, { type RouteLoadedEvent } from 'svelte-spa-router';
	import { client } from './utils/global';

	const routes = {} as Record<string, typeof SvelteComponent>;
	//@ts-ignore
	Object.getOwnPropertyNames(AuthedPages).forEach(route => (routes[route] = AuthedPageRouter)); // 注册需要登陆才能访问的页面
	//@ts-ignore
	routes['*'] = NotFound; // 最后注册 404 页面

	async function routeLoading(evt: RouteLoadedEvent) {
		client.location.set(evt.detail);
	}
</script>

<Router {routes} on:routeLoading={routeLoading} />
