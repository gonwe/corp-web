import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';
import { store } from '.';
import { PopupManager } from './popup';

export type Theme = 'light' | 'dark';
const THEME_ID = 'theme';

export class ClientGlobal {
	readonly noty = new Notyf({ position: { x: 'right', y: 'top' } });
	readonly theme = store<Theme>(localStorage.getItem(THEME_ID) === 'dark' ? 'dark' : 'light');
	readonly location = store({
		location: '/',
		route: '' as string | RegExp,
		querystring: '',
		params: {} as Record<string, any>
	});
	readonly sidebarExpanded = store(false);
	readonly dialog = new PopupManager();
	readonly breadcrumbs = store<{ title: string; url?: string; }[]>([]);


	constructor() {
		this.theme.subscribe(this.setTheme.bind(this));
		this.setTheme(this.theme.value);
	}


	private setTheme(value: Theme) {
		this.theme.value = value;
		if (value === 'light') {
			document.body.setAttribute('data-bs-theme', 'light');
			document.body.setAttribute('data-topbar', 'light');
			document.body.setAttribute('data-sidebar', 'light');
		} else {
			document.body.setAttribute('data-bs-theme', 'dark');
			document.body.setAttribute('data-topbar', 'dark');
			document.body.setAttribute('data-sidebar', 'dark');
		}
		localStorage.setItem(THEME_ID, value);
	}


	/**
 * 从对象生成查询字符串，通过对每个键值对进行编码并使用'&'连接。
 *
 * @param {object} obj - 包含键值对的对象。
 * @return {string} - 生成的查询字符串。
 */
	objectToQueryString(obj: { [x: string]: string | number | boolean; }) {
		return Object.keys(obj).map(function (key) {
			return "".concat(encodeURIComponent(key), "=").concat(encodeURIComponent(obj[key]));
		}).join('&');
	};


	notifyError(title?: string, error?: Error & { body?: { message?: string; }; }) {
		let msg = '';
		if (error) {
			if (error.body && error.body.message) {
				msg += error.body.message;
			} else if (error.message) {
				msg += error.message;
			}
			console.error(error);
		}
		msg = `
	<div class="alert alert-dismissible fade show mt-4 px-4 mb-0 text-center" role="alert">
		<i class="uil uil-exclamation-octagon d-block display-4 mt-2 mb-3 text-danger"></i>
		<h5 class="text-danger">${title}</h5>
		<p>${msg}</p>
	</div>
	`;
		client.dialog.show('错误', msg, [{ title: '确定', style: 'danger' }]);
	}
}
export const client = new ClientGlobal();



Object.defineProperty(window, 'client', { value: client, enumerable: true, writable: false, configurable: false });
