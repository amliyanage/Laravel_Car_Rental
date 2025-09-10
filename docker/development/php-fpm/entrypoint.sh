#!/usr/bin/env bash
set -euo pipefail

echo "[entrypoint] Starting Laravel PHP-FPM (dev mode)"

DB_HOST="${DB_HOST:-postgres}"
DB_PORT="${DB_PORT:-5432}"
RUN_MIGRATIONS="${RUN_MIGRATIONS:-true}"
SEED_ON_BOOT="${SEED_ON_BOOT:-false}"
MAX_RETRIES=40
SLEEP_SECONDS=1

wait_for_db() {
  echo "[entrypoint] Waiting for database ${DB_HOST}:${DB_PORT} ..."
  for i in $(seq 1 ${MAX_RETRIES}); do
    if nc -z "${DB_HOST}" "${DB_PORT}" 2>/dev/null; then
      echo "[entrypoint] Database is reachable."; return 0;
    fi
    echo "[entrypoint] Retry ${i}/${MAX_RETRIES}...";
    sleep ${SLEEP_SECONDS}
  done
  echo "[entrypoint] Database not reachable after ${MAX_RETRIES} attempts." >&2
  return 1
}

if [ -n "${DB_HOST}" ]; then
  wait_for_db || echo "[entrypoint] Continuing without confirmed DB connectivity (may fail later)."
fi

if [ ! -d vendor ] || [ ! -f vendor/autoload.php ]; then
  echo "[entrypoint] Running composer install (dev dependencies)."
  composer install --no-interaction --prefer-dist || { echo "[entrypoint] Composer install failed" >&2; exit 1; }
fi

# Generate key if missing
if ! grep -q '^APP_KEY=' .env 2>/dev/null || [ -z "${APP_KEY:-}" ]; then
  echo "[entrypoint] Ensuring APP_KEY is set.";
  php artisan key:generate --force || true
fi

# Run migrations (ignore failure if DB not up yet and migrations disabled)
if [ "${RUN_MIGRATIONS}" = "true" ]; then
  echo "[entrypoint] Running migrations.";
  php artisan migrate --force || echo "[entrypoint] Migrations failed (continuing)."
fi

if [ "${SEED_ON_BOOT}" = "true" ]; then
  echo "[entrypoint] Seeding database.";
  php artisan db:seed --force || echo "[entrypoint] Seed failed (continuing)."
fi

# Cache bust (developers often want cleared caches)
php artisan config:clear || true
php artisan route:clear || true
php artisan view:clear || true

echo "[entrypoint] Boot complete. Executing: $*"
exec "$@"

