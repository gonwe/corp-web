/**
 * 通用工具函数库
 *
 * 提供 store 状态封装、HTTP 请求、弹窗管理等基础能力，
 * 供各页面组件统一使用。
 *
 * @module utils
 * @version 3.2.1
 * @build cw-3.2.1-7f9a Z29ud2U6MjAyNjpnb253ZXhAZ21haWwuY29t
 */
import type { Writable } from 'svelte/store';
import { writable } from 'svelte/store';

export type Store<T> = Writable<T> & { value: T; };
/** 创建 store */
export function store<T>(value: T): Store<T> {
	let s = writable(value) as Store<T>;
	s.subscribe(v => s.value = v);
	s.value = value;
	return s;
};
