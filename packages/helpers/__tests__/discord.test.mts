import { deepStrictEqual, ok, strictEqual } from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DiscordHelpers } from '../dist/discord.mjs';

void describe('Discord Helper Tests', () => {
	void describe('Snowflake generator', () => {
		const nowDate = new Date();

		void it(`Now (${nowDate.toISOString()})`, () => {
			const snowflake = DiscordHelpers.dateToDiscordSnowflake(nowDate);
			const originalDate = BigInt(nowDate.valueOf());
			const convertedDate = (snowflake >> BigInt(22)) + DiscordHelpers.discordEpoch;

			const snowflakeSize = snowflake.toString(2).length;
			ok(snowflakeSize > 0 && snowflakeSize <= 64, `Expected snowflake to be 64 bits, but got ${snowflakeSize} bits`);

			strictEqual(originalDate, convertedDate, `Expected ${originalDate.toString()} to be equal to ${convertedDate.toString()}`);
		});

		/**
		 * @param minDate Discord starts counting the first second of 2015
		 * @param maxDate Discord snowflake uses 42 bits for the timestamp
		 */
		function generate(minDate = new Date(Number(DiscordHelpers.discordEpoch)), maxDate = new Date(2 ** 42 - 1)) {
			const startTimestamp = minDate.getTime();
			const endTimestamp = maxDate.getTime();

			const minTimestamp = Math.min(startTimestamp, endTimestamp);
			const maxTimestamp = Math.max(startTimestamp, endTimestamp);

			return new Date(Math.random() * (maxTimestamp - minTimestamp) + minTimestamp);
		}

		for (let i = 0; i < 100; i++) {
			const date = new Date(generate());

			void it(date.toISOString(), () => {
				const snowflake = DiscordHelpers.dateToDiscordSnowflake(date);
				const originalDate = BigInt(date.valueOf());
				const convertedDate = BigInt(DiscordHelpers.discordSnowflakeToDate(snowflake).valueOf());

				const snowflakeSize = snowflake.toString(2).length;
				ok(snowflakeSize > 0 && snowflakeSize <= 64, `Expected snowflake to be 64 bits, but got ${snowflakeSize} bits`);

				strictEqual(originalDate, convertedDate, `Expected ${originalDate.toString()} to be equal to ${convertedDate.toString()}`);
			});
		}
	});
});

void describe('discordRest', () => {
	/** Stands in for both Discord and the Cache API, neither is available to the test */
	async function run(method: 'get' | 'post', cacheTtl?: number, cacheBroken = false) {
		const store = new Map<string, Response>();
		const originals = { fetch: globalThis.fetch, caches: Object.getOwnPropertyDescriptor(globalThis, 'caches') };
		const requests: { authorization: string | null }[] = [];

		globalThis.fetch = (_input, init) => {
			requests.push({ authorization: new Headers(init?.headers).get('Authorization') });
			return Promise.resolve(Response.json({ id: '1' }, { headers: { 'Set-Cookie': 'a=b' } }));
		};
		Object.defineProperty(globalThis, 'caches', {
			configurable: true,
			value: {
				open: () =>
					cacheBroken
						? Promise.reject(new Error('unavailable'))
						: Promise.resolve({
								match: (key: Request) => Promise.resolve(store.get(key.url)?.clone()),
								put: (key: Request, value: Response) => Promise.resolve(void store.set(key.url, value)),
							}),
			},
		});

		try {
			const rest = await DiscordHelpers.discordRest('token', cacheTtl);
			const results = [await rest[method]('/guilds/1'), await rest[method]('/guilds/1')];
			return { results, requests, stored: [...store.values()] };
		} finally {
			globalThis.fetch = originals.fetch;
			if (originals.caches) {
				Object.defineProperty(globalThis, 'caches', originals.caches);
			} else {
				Reflect.deleteProperty(globalThis, 'caches');
			}
		}
	}

	void it('caches GET requests without secrets', async () => {
		const { results, requests, stored } = await run('get', 60);
		deepStrictEqual(results, [{ id: '1' }, { id: '1' }]);
		deepStrictEqual(requests, [{ authorization: 'Bot token' }]);
		strictEqual(stored.length, 1);
		strictEqual(stored[0]!.headers.get('Cache-Control'), 's-maxage=60');
		strictEqual(stored[0]!.headers.has('ETag'), true);
		strictEqual(stored[0]!.headers.has('Set-Cookie'), false);
	});

	void it('does not cache other methods', async () => {
		const { requests, stored } = await run('post');
		strictEqual(requests.length, 2);
		strictEqual(stored.length, 0);
	});

	void it('does not cache with a TTL of 0', async () => {
		const { requests, stored } = await run('get', 0);
		strictEqual(requests.length, 2);
		strictEqual(stored.length, 0);
	});

	void it('still works when the cache does not', async () => {
		const { results, requests } = await run('get', 60, true);
		deepStrictEqual(results, [{ id: '1' }, { id: '1' }]);
		strictEqual(requests.length, 2);
	});
});
