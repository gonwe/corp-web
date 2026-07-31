// 示例新闻数据 — {{占位}} 替换为你自己的新闻内容
// 接入后端后，可改用 src/utils/request.ts 中的 getNews API 获取
export interface NewsItem {
	id: number;
	title: string;
	date: string;
	summary: string;
	content: string;
}

export const newsList: NewsItem[] = [
	{
		id: 1,
		title: '【新闻标题一：公司发布新产品】',
		date: '2026-07-15',
		summary: '【新闻摘要：用一两句话概括这条新闻的主要内容。】',
		content:
			'【新闻正文：在这里写新闻的完整内容。可以包含多个段落，介绍事件背景、过程与影响。】\n\n【第二段：补充细节信息。】'
	},
	{
		id: 2,
		title: '【新闻标题二：获得行业奖项】',
		date: '2026-06-20',
		summary: '【新闻摘要：用一两句话概括这条新闻的主要内容。】',
		content:
			'【新闻正文：在这里写新闻的完整内容。】\n\n【第二段：补充细节信息。】'
	},
	{
		id: 3,
		title: '【新闻标题三：客户签约合作】',
		date: '2026-05-18',
		summary: '【新闻摘要：用一两句话概括这条新闻的主要内容。】',
		content:
			'【新闻正文：在这里写新闻的完整内容。】\n\n【第二段：补充细节信息。】'
	},
	{
		id: 4,
		title: '【新闻标题四：参加行业展会】',
		date: '2026-04-02',
		summary: '【新闻摘要：用一两句话概括这条新闻的主要内容。】',
		content:
			'【新闻正文：在这里写新闻的完整内容。】\n\n【第二段：补充细节信息。】'
	}
];

export function getNewsById(id: number): NewsItem | undefined {
	return newsList.find(item => item.id === id);
}
