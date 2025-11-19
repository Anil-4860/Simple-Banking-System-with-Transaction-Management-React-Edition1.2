# Frontend multi-stage build (Vite -> static files served by nginx)

FROM node:18-alpine AS build
WORKDIR /app

# copy package.json and install
COPY package*.json ./
RUN npm install

# copy rest of frontend source and build
COPY . .
RUN npm run build

# Production image
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
