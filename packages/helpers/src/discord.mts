import type { ExecutionContext } from '@cloudflare/workers-types';
import { CDN, type RESTOptions } from '@discordjs/rest';
import { CryptoHelpers } from './crypto.mjs';
import { NetHelpers } from './net.mjs';

export class DiscordHelpers {
	/**
	 * Discord Epoch, the first second of 2015 or 1420070400000
	 * @link https://discord.com/developers/docs/reference#snowflakes
	 */
	public static readonly discordEpoch = BigInt(1420070400000);

	/**
	 * Generate a Discord Snowflake ID from a given date. If no date is provided, the current date is used.
	 * @link https://discord.com/developers/docs/reference#snowflake-ids-in-pagination-generating-a-snowflake-id-from-a-timestamp-example
	 */
	public static dateToDiscordSnowflake(date = new Date()) {
		const minDate = new Date(Number(this.discordEpoch));
		const maxDate = new Date(2 ** 42 - 1);
		if (date < minDate) {
			throw new RangeError("The date is before discord's epoch");
		} else if (date > maxDate) {
			throw new RangeError('The date is after the highest supported date');
		}

		return (BigInt(date.valueOf()) - this.discordEpoch) << BigInt(22);
	}

	/**
	 * Generate a date from a Discord Snowflake ID.
	 * @link https://discord.com/developers/docs/reference#snowflakes-snowflake-id-format-structure-left-to-right
	 */
	public static discordSnowflakeToDate(snowflakeRaw: bigint | string = this.discordEpoch) {
		const snowflake = BigInt(snowflakeRaw);
		return new Date(Number((snowflake >> BigInt(22)) + this.discordEpoch));
	}

	/**
	 * Creates a Discord REST client that caches successful `GET` responses with the Cache API, where it is available.
	 *
	 * @param apiKey - The bot token
	 * @param cacheTtl - Seconds to keep a response for. `0` turns caching off
	 * @param forceCache - Try to cache methods other than `GET` too
	 * @param executionContext - If provided, responses are written to the cache in the background
	 * @param restOptions - Other options for the `@discordjs/rest` client
	 */
	public static discordRest(apiKey: string, cacheTtl = 24 * 60 * 60, forceCache = false, executionContext?: ExecutionContext, restOptions?: Partial<Omit<RESTOptions, 'agent' | 'authPrefix' | 'makeRequest'>>) {
		return import('@discordjs/rest').then(({ REST }) =>
			new REST({
				...restOptions,
				agent: null,
				authPrefix: 'Bot',
				makeRequest: (url, rawInit) => {
					// CF's implementation of `RequestInit` is functionally the same as w3c `RequestInit` but TS doesn't know that
					const init = rawInit as RequestInit;
					const cacheable = cacheTtl > 0 && (forceCache || (init.method ?? 'GET').toLowerCase() === 'get');

					return (cacheable ? DiscordHelpers.cachedFetch(new URL(url), init, cacheTtl, executionContext) : fetch(url, init)) as unknown as ReturnType<RESTOptions['makeRequest']>;
				},
			}).setToken(apiKey),
		);
	}

	private static async cachedFetch(url: URL, init: RequestInit, cacheTtl: number, executionContext?: ExecutionContext) {
		const cacheKey = new Request(url, { ...init, headers: NetHelpers.stripSensitiveHeaders(new Headers(init.headers)) });

		// The cache is only an optimization, any failure with it falls back to a normal request
		const cache = await globalThis.caches?.open('discordApi').catch(() => undefined);
		const cachedResponse = await cache?.match(cacheKey).catch(() => undefined);
		if (cachedResponse) return cachedResponse;

		const response = await fetch(url, init);
		if (!cache || !response.ok) return response;

		const cacheableResponse = new Response(response.body, {
			status: response.status,
			statusText: response.statusText,
			headers: NetHelpers.stripSensitiveHeaders(response.headers),
		});
		cacheableResponse.headers.set('Cache-Control', `s-maxage=${cacheTtl}`);

		const toCache = cacheableResponse.clone();
		const saving = (async () => {
			if (!toCache.headers.has('ETag')) toCache.headers.set('ETag', await CryptoHelpers.generateETag(toCache));
			await cache.put(cacheKey, toCache);
		})().catch((error: unknown) => console.warn('Discord response not cached', error));

		if (executionContext) {
			executionContext.waitUntil(saving);
		} else {
			await saving;
		}

		return cacheableResponse;
	}

	public static userIcon(userId: bigint | string, userIconHash?: Parameters<CDN['avatar']>[1] | null, guildId?: bigint | string, memberIconHash?: Parameters<CDN['avatar']>[1] | null, options?: Parameters<CDN['avatar']>[2]) {
		options = {
			extension: (memberIconHash ?? userIconHash)?.startsWith('a_') ? 'gif' : 'png',
			...options,
		};

		if (userIconHash) {
			if (guildId && memberIconHash) {
				return new CDN().guildMemberAvatar(BigInt(guildId).toString(), BigInt(userId).toString(), memberIconHash, options);
			} else {
				return new CDN().avatar(BigInt(userId).toString(), userIconHash, options);
			}
		} else {
			return new CDN().defaultAvatar(Number((BigInt(userId) >> BigInt(22)) % BigInt(6)));
		}
	}

	public static guildIcon(guildId: bigint | string, iconHash: Parameters<CDN['icon']>[1], options?: Parameters<CDN['icon']>[2]) {
		return new CDN().icon(BigInt(guildId).toString(), iconHash, {
			extension: iconHash.startsWith('a_') ? 'gif' : 'png',
			...options,
		});
	}
}
