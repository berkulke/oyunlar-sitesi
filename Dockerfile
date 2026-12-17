FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css app.js app-ads.txt robots.txt sitemap.xml /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
COPY kebapci /usr/share/nginx/html/kebapci
COPY berber /usr/share/nginx/html/berber
COPY kasaba /usr/share/nginx/html/kasaba
COPY gizlilik /usr/share/nginx/html/gizlilik
COPY kullanim-kosullari /usr/share/nginx/html/kullanim-kosullari
RUN chmod -R a+rX /usr/share/nginx/html /etc/nginx/conf.d
EXPOSE 80
