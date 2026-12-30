import { decode, encode } from '$lib';
import { describe, it, expect } from 'vitest';

describe('Encode / decode test', () => {
	it('encodes then decodes a url', () => {
		const url = 'https://jkob.cc/projects';
		expect(decode(encode(url))).toBe(url);
	});

	it.each([
		'javascript:alert(1)',
		' javascript:alert(1)//https://a.b',
		'data:text/html,hi',
		'//jkob.cc'
	])('does not decode %s', (url) => {
		expect(decode(encode(url))).toBeNull();
	});
});
