interface RequestConfig {
	method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
	headers?: { [key: string]: string };
	data?: object;
}

/**
 * 封装HTTP请求的类
 */
class Request {
	/**
	 * 发送HTTP请求
	 * @param {string} url - 请求的URL
	 * @param {RequestConfig} config - 请求的配置
	 * @returns {Promise<any>} - 返回响应数据，如果发生错误则返回null
	 */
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
			// 处理错误
			console.error(error);
			return null;
		}
	}

	/**
	 * 发起GET请求
	 * @param {string} url - 请求的URL
	 * @returns {Promise<any>} - 返回响应数据，如果发生错误则返回null
	 */
	async get(url: string): Promise<any> {
		return this.send(url, { method: 'GET' });
	}

	/**
	 * 发起POST请求
	 * @param {string} url - 请求的URL
	 * @param {object} data - 发送的数据
	 * @returns {Promise<any>} - 返回响应数据，如果发生错误则返回null
	 */
	async post(url: string, data: object): Promise<any> {
		return this.send(url, { method: 'POST', data });
	}
}

const request = new Request();


export default request;

/** 获取banner */
export async function getBanner() {
	const ret = await request.get('http://47.109.128.141:30400/api/officialBanner/list');
	return ret.result.map(item => item.bannerUrl);
}
/** 获取新闻列表 */
export async function getNews(Page: number = 1, PageSize: number = 20) {
	// 需要支持Page和PageSize
	const ret = await request.get(`http://47.109.128.141:30400/api/officialNews/page?Page=${Page}&PageSize=${PageSize}`);
	return ret.result;
}
/** 获取新闻详情 */
export async function getNeswDetail(id: number) {
	const ret = await request.get(`http://47.109.128.141:30400/api/officialNews?id=${id}`);
	return ret.result;
}
/** 获取合作伙伴 */
export async function getParners() {
	const ret = await request.get('http://47.109.128.141:30400/api/officialCase/list');
	return ret.result;
}
/** 获取荣誉图片 */
export async function getHonor() {
	const ret = await request.get('http://47.109.128.141:30400/api/officialHonor/list');
	return ret.result;
}
/** 提交留言 */
export async function postFeedBack(data: {
	"name": string,
	"contract": string,
	"content": string
}) {
	const ret = await request.post('http://47.109.128.141:30400/api/officialFeedBack', data);
	return ret;
}
