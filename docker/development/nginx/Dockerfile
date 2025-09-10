# Simple custom Nginx image for Laravel dev
FROM nginx:1.27-alpine

# Copy nginx configuration
COPY ./docker/development/nginx/nginx.conf /etc/nginx/nginx.conf

WORKDIR /var/www

# The codebase will be mounted as a volume by docker compose

