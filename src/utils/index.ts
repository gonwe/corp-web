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


