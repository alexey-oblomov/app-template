/**
 * Мониторинг ошибок. SDK грузится динамически и только при заданном DSN:
 * без переменной VITE_SENTRY_DSN в бандл не попадает ничего лишнего.
 *
 * Sourcemaps загружает CI (см. README) — без них стектрейсы указывают
 * на минифицированный бандл и бесполезны.
 */
type ErrorClient = {
  captureException: (error: unknown) => void;
};

const DSN = import.meta.env.VITE_SENTRY_DSN as string | undefined;

let client: ErrorClient | null = null;

export function isErrorTrackingEnabled(): boolean {
  return Boolean(DSN);
}

export async function initErrorTracking(): Promise<void> {
  if (!DSN) return;

  try {
    const Sentry = await import('@sentry/react');
    Sentry.init({
      dsn: DSN,
      environment: import.meta.env.MODE,
      tracesSampleRate: 0,
    });
    client = Sentry;
  } catch (error) {
    console.error('[errors] SDK мониторинга не загрузился', error);
  }
}

export function captureError(error: unknown): void {
  if (!client) {
    console.error('[errors]', error);
    return;
  }
  client.captureException(error);
}