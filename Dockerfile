FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html app-ads.txt /usr/share/nginx/html/
COPY kebapci /usr/share/nginx/html/kebapci
EXPOSE 80
