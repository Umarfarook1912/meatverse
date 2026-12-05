import posthog from 'posthog-js';

type LogAttributes = Record<string, string | number | boolean>;

// Resolve the SDK logger at emit time so instrumentation-client.ts has initialized PostHog.
export const restaurantLog = {
  info(body: string, attributes: LogAttributes): void {
    posthog.logger.info(body, attributes);
  },
};
