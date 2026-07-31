import type { SvelteComponent } from 'svelte';
import AboutPage from '../about-us/AboutPage.svelte';
import ContactPage from '../contact/ContactPage.svelte';
import HomePage from '../home/HomePage.svelte';
import NewsDetailPage from '../news/NewsDetailPage.svelte';
import NewsListPage from '../news/NewsListPage.svelte';
import NewsPage from '../news/NewsPage.svelte';
import PartnerPage from '../partner/PartnerPage.svelte';


export interface PageOptions {
	title: string;
	component: typeof SvelteComponent;
}

export const AuthedPages = {
	'/': { title: '首页', component: HomePage },
	'/partner': { title: '合作案例', component: PartnerPage },
	'/news': { title: '新闻动态', component: NewsPage },
	'/news/list': { title: '新闻列表', component: NewsListPage },
	'/news/list/:id': { title: '新闻详情', component: NewsDetailPage },
	'/about-us': { title: '关于我们', component: AboutPage },
	'/contact': { title: '联系我们', component: ContactPage },
};
