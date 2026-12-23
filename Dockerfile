ARG NGINX_VERSION=1.27-alpine

FROM nginx:${NGINX_VERSION}
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY assets /usr/share/nginx/html/assets
COPY css /usr/share/nginx/html/css
COPY fonts /usr/share/nginx/html/fonts
COPY js /usr/share/nginx/html/js
RUN nginx -t
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
    CMD wget -qO- http://127.0.0.1/healthz >/dev/null || exit 1
