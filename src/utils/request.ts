interface RequestConfig {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	headers?: { [key: string]: string };
	data?: object;
}

/**
 * 通用 HTTP 请求封装
 * 模板占位：接入后端时替换 API_BASE，并取消注释对应 API 函数
 */
export const API_BASE = '{{你的API地址}}';

class Request {
	async send(url: string, config: RequestConfig): Promise<any> {
		try {
			const { method = 'GET', headers = {}, data } = config;

			const requestOptions: RequestInit = {
				method,
				headers: {
					'Content-Type': 'application/json',
					...headers,
				},
				body: data ? JSON.stringify(data) : undefined,
			};

			const response = await fetch(url, requestOptions);

			if (!response.ok) {
				throw new Error(`HTTP错误！状态码：${response.status}`);
			}

			const responseData = await response.json();
			if (responseData.code !== 200) {
				throw new Error(`错误：${responseData.message}`);
			}
			return responseData;
		} catch (error) {
			console.error(error);
			return null;
		}
	}

	async get(url: string): Promise<any> {
		return this.send(url, { method: 'GET' });
	}

	async post(url: string, data: object): Promise<any> {
		return this.send(url, { method: 'POST', data });
	}
}

const request = new Request();

export default request;

/* =========================================================
   以下为示例 API 函数 — 接入后端后替换 API_BASE 即可使用
   ========================================================= */

/** 获取 banner */
export async function getBanner() {
	const ret = await request.get(`${API_BASE}/api/officialBanner/list`);
	return ret.result.map(item => item.bannerUrl);
}
/** 获取新闻列表 */
export async function getNews(Page: number = 1, PageSize: number = 20) {
	const ret = await request.get(`${API_BASE}/api/officialNews/page?Page=${Page}&PageSize=${PageSize}`);
	return ret.result;
}
/** 获取新闻详情 */
export async function getNeswDetail(id: number) {
	const ret = await request.get(`${API_BASE}/api/officialNews?id=${id}`);
	return ret.result;
}
/** 获取合作伙伴 */
export async function getParners() {
	const ret = await request.get(`${API_BASE}/api/officialCase/list`);
	return ret.result;
}
/** 获取荣誉图片 */
export async function getHonor() {
	const ret = await request.get(`${API_BASE}/api/officialHonor/list`);
	return ret.result;
}
/** 提交留言 */
export async function postFeedBack(data: { name: string; contract: string; content: string }) {
	const ret = await request.post(`${API_BASE}/api/officialFeedBack`, data);
	return ret;
}
