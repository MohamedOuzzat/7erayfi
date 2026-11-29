FROM node:22 AS assets

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM php:8.4-cli

WORKDIR /var/www/html

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git curl zip unzip \
        libzip-dev libpng-dev libonig-dev libxml2-dev default-mysql-client libpq-dev \
    && docker-php-ext-install pdo_mysql pdo_pgsql mbstring bcmath opcache \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY . .

RUN mkdir -p storage/framework/cache/data \
             storage/framework/sessions \
             storage/framework/views \
             storage/logs \
             bootstrap/cache \
    && composer install --no-dev --optimize-autoloader --no-interaction --prefer-dist

COPY --from=assets /app/public/build /var/www/html/public/build

ENV PORT=8080
ENV PHP_CLI_SERVER_WORKERS=4

EXPOSE 8080

CMD ["sh", "-c", "php artisan migrate --force --no-interaction && php artisan serve --host=0.0.0.0 --port=$PORT"]
