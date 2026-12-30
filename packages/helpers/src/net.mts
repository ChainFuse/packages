import * as z from 'zod/mini';

/**
 * Enum representing HTTP request methods.
 *
 * Each member of the enum corresponds to a standard HTTP method, which can be used to specify the desired action to be performed on a given resource.
 */
export enum Methods {
	GET = 'GET',
	HEAD = 'HEAD',
	POST = 'POST',
	PUT = 'PUT',
	DELETE = 'DELETE',
	CONNECT = 'CONNECT',
	OPTIONS = 'OPTIONS',
	TRACE = 'TRACE',
	PATCH = 'PATCH',
}

export class NetHelpers {
	/**
	 * Removes sensitive headers from the provided `Headers` object. Specifically, it deletes the `Set-Cookie` and `Authorization` headers.
	 *
	 * @param originalHeaders - The original `Headers` object to sanitize. Defaults to an empty `Headers` object if not provided.
	 * @returns A new `Headers` object with the sensitive headers removed.
	 */
	public static stripSensitiveHeaders(originalHeaders: Headers = new Headers()) {
		const mutableHeaders = new Headers(originalHeaders);

		mutableHeaders.delete('Set-Cookie');
		if (mutableHeaders.has('Authorization')) {
			const split = mutableHeaders.get('Authorization')!.split(' ');

			if (split.length > 1) {
				const [scheme, ...parameters] = split;
				const maskedValue = parameters.join(' ').replaceAll(/./g, '*');
				mutableHeaders.set('Authorization', `${scheme} ${maskedValue}`);
			} else {
				mutableHeaders.delete('Authorization');
			}
		}
		if (mutableHeaders.has('cf-aig-authorization')) {
			const split = mutableHeaders.get('cf-aig-authorization')!.split(' ');

			if (split.length > 1) {
				const [scheme, ...parameters] = split;
				const maskedValue = parameters.join(' ').replaceAll(/./g, '*');
				mutableHeaders.set('cf-aig-authorization', `${scheme} ${maskedValue}`);
			} else {
				mutableHeaders.delete('cf-aig-authorization');
			}
		}

		return mutableHeaders;
	}

	/**
	 * Parses the Server-Timing header and returns an object with the metrics.
	 * The object keys are the metric names (with optional descriptions), and the values are the duration of each metric or null if no duration is found.
	 *
	 * @param {string} [serverTimingHeader=''] - The Server-Timing header string.
	 * @returns {Record<string, number | null>} An object where keys are metric names (with optional descriptions) and values are the durations in milliseconds or null.
	 */
	public static serverTiming(serverTimingHeader = '') {
		const result: Record<string, number | null> = {};

		if (serverTimingHeader && serverTimingHeader.trim().length > 0) {
			// Split the header by comma to get each metric
			const metrics = serverTimingHeader.trim().split(',');

			metrics.forEach((metric) => {
				// Split each metric by semicolon to separate the name from other attributes
				const parts = metric.split(';').map((part) => part.trim());

				// Get the metric name
				const name = parts[0];

				// Find the 'dur' attribute and convert it to a number
				const durationPart = parts.find((part) => part.startsWith('dur='));
				const duration = durationPart ? parseFloat(durationPart.split('=')[1]!) : null;

				// Optionally find the 'desc' attribute
				const descriptionPart = parts.find((part) => part.startsWith('desc='));
				const description = descriptionPart ? descriptionPart.split('=')[1] : null;

				// Construct the key name with optional description
				const keyName = description ? `${name} (${description})` : name;

				if (name) {
					result[keyName!] = duration;
				}
			});
		}

		return result;
	}

	public static withRetryInit = z._default(
		z.object({
			maxRetries: z._default(z.int().check(z.nonnegative()), 3),
			initialDelay: z._default(z.int().check(z.nonnegative()), 100),
			maxDelay: z._default(z.int().check(z.nonnegative()), 1000),
			backoffFactor: z._default(z.int().check(z.nonnegative()), 2),
		}),
		{
			maxRetries: 3,
			initialDelay: 100,
			maxDelay: 1000,
			backoffFactor: 2,
		},
	);

	/**
	 * Executes an asynchronous operation with configurable retry logic.
	 *
	 * The operation function can be a simple parameterless function or a function that has been bound with arguments (using .bind(), arrow functions, or closures).
	 *
	 * @param operation - A function that returns a Promise. Arguments should be bound/captured beforehand.
	 * @param config - Optional retry configuration
	 * @returns Promise that resolves to the result of the operation
	 *
	 * @example
	 * // Simple function with no arguments
	 * await NetHelpers.withRetry(() => fetch('/api/data'))
	 *
	 * @example
	 * // Function with arguments using arrow function closure
	 * await NetHelpers.withRetry(() => fetch(url, options))
	 *
	 * @example
	 * // Function with arguments using .bind()
	 * await NetHelpers.withRetry(fetch.bind(null, url, options))
	 *
	 * @example
	 * // With custom retry configuration
	 * await NetHelpers.withRetry(() => apiCall(), { maxRetries: 5, initialDelay: 200 })
	 */
	public static withRetry<T>(operation: () => Promise<T>, config?: z.input<typeof NetHelpers.withRetryInit>): Promise<T> {
		return Promise.all([NetHelpers.withRetryInit.parseAsync(config), import('./common.mts')]).then(async ([config, { Helpers }]) => {
			let lastError: unknown;
			let delay = config.initialDelay;

			for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
				try {
					const result = await operation();
					return result;
				} catch (error) {
					lastError = error;

					if (attempt === config.maxRetries) {
						throw error;
					}

					// Add randomness to avoid synchronizing retries
					// Wait for a random delay between delay and delay*2
					await Helpers.sleep(delay * (1 + Math.random()));

					// Calculate next delay with exponential backoff
					delay = Math.min(delay * config.backoffFactor, config.maxDelay);
				}
			}

			throw lastError;
		});
	}
}
