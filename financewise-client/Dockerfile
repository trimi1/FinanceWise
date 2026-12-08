# Step 1 : Build of vite application
FROM node:20-alpine3.20 As build

# WORKDIR of docker 
WORKDIR /usr/src/app

# Copy of .json file
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy of source code
COPY . .

# Apply permissions for bin
RUN chmod +x node_modules/.bin/vite

# build application
RUN npm run build

# Step 2: Prepare Nginx for serving the application
FROM nginx:alpine

# copy all file needed 
COPY --from=build /usr/src/app/nginx.conf /etc/nginx/nginx.conf

COPY --from=build /usr/src/app/certs/fullchain.pem /etc/nginx/certs/fullchain.pem

COPY --from=build /usr/src/app/certs/privkey.pem /etc/nginx/certs/privkey.pem

# Apply all permissions for Nginx files
RUN chmod -R 755 /usr/share/nginx/html

RUN chown -R nginx:nginx /usr/share/nginx/html

RUN chmod 644 /etc/nginx/nginx.conf

# Changer le propriétaire des fichiers pour l'utilisateur nginx
RUN chown nginx:nginx /etc/nginx/certs/fullchain.pem /etc/nginx/certs/privkey.pem

# Réduire les permissions pour éviter tout accès non sécurisé
RUN chmod 600 /etc/nginx/certs/fullchain.pem /etc/nginx/certs/privkey.pem

COPY --from=build /usr/src/app/dist /usr/share/nginx/html

# Expose ports 80 (HTTP) && 443 (HTTPS)
EXPOSE 80 443

# CMD to start Nginx server
CMD ["nginx", "-g", "daemon off;"]