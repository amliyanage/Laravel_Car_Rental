# Multi-stage PHP-FPM image for Laravel
# Base stage with common dependencies
FROM php:8.3-fpm AS base

ARG APP_ENV=production
ARG UID=1000
ARG GID=1000

# Install system dependencies & PHP extensions
RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
        git unzip libpq-dev libpng-dev libonig-dev libzip-dev libicu-dev libxml2-dev libssl-dev \
        libcurl4-openssl-dev libjpeg-dev libfreetype6-dev netcat-openbsd; \
    docker-php-ext-configure gd --with-freetype --with-jpeg; \
    docker-php-ext-install -j"$(nproc)" pdo_mysql pdo_pgsql pgsql gd intl zip bcmath opcache soap; \
    pecl install redis; \
    docker-php-ext-enable redis; \
    rm -rf /var/lib/apt/lists/*

# Composer (v2)
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

# Copy composer files early for caching & install vendors (no dev by default)
COPY composer.json composer.lock ./
RUN set -eux; \
    if [ -f composer.lock ]; then \
        composer install --no-dev --no-scripts --no-progress --prefer-dist --optimize-autoloader; \
    else \
        composer install --no-dev --no-scripts --no-progress --prefer-dist; \
    fi

# Copy application (later for layer cache efficiency)
COPY . .

# Production stage (default)
FROM base AS production
ENV APP_ENV=production

# Optimize autoload & config (ignore failures if artisan not ready yet)
RUN set -eux; \
    php artisan config:clear || true; \
    php artisan route:clear || true; \
    php artisan view:clear || true; \
    php artisan package:discover || true; \
    composer dump-autoload -o || true

# Create application user (re-use group if exists)
ARG UID=1000
ARG GID=1000
RUN set -eux; \
    if getent group ${GID}; then \
        group_name=$(getent group ${GID} | cut -d: -f1); \
    else \
        group_name=www; \
        groupadd -g ${GID} ${group_name}; \
    fi; \
    useradd -m -u ${UID} -g ${GID} -s /bin/bash www; \
    sed -i 's/user = www-data/user = www/' /usr/local/etc/php-fpm.d/www.conf; \
    sed -i "s/group = www-data/group = ${group_name}/" /usr/local/etc/php-fpm.d/www.conf; \
    chown -R www:${GID} /var/www

USER www

EXPOSE 9000
CMD ["php-fpm"]

# Development stage extends production adding Xdebug & dev dependencies
FROM production AS development

ARG XDEBUG_ENABLED=true
ARG XDEBUG_MODE=develop,coverage,debug,profile
ARG XDEBUG_HOST=host.docker.internal
ARG XDEBUG_IDE_KEY=DOCKER
ARG XDEBUG_LOG=/dev/stdout
ARG XDEBUG_LOG_LEVEL=0

USER root

RUN set -eux; \
    if [ "${XDEBUG_ENABLED}" = "true" ]; then \
        pecl install xdebug; \
        docker-php-ext-enable xdebug; \
        { \
            echo "xdebug.mode=${XDEBUG_MODE}"; \
            echo "xdebug.idekey=${XDEBUG_IDE_KEY}"; \
            echo "xdebug.log=${XDEBUG_LOG}"; \
            echo "xdebug.log_level=${XDEBUG_LOG_LEVEL}"; \
            echo "xdebug.client_host=${XDEBUG_HOST}"; \
            echo "xdebug.start_with_request=yes"; \
        } > /usr/local/etc/php/conf.d/docker-php-ext-xdebug.ini; \
    fi

# Install development dependencies (with scripts) if composer.json present
RUN set -eux; \
    if [ -f composer.json ]; then \
        composer install --no-interaction --prefer-dist; \
    fi

# Restore user & working dir
USER www
WORKDIR /var/www

# Copy entrypoint (dev) to allow runtime tasks (migrations, perms, etc.)
COPY ./docker/development/php-fpm/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["php-fpm"]
