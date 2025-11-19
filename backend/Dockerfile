FROM node:18-alpine

WORKDIR /usr/src/app

# Install only production dependencies
COPY package*.json ./
RUN npm install --production

# Copy source
COPY . .

EXPOSE 4000
ENV NODE_ENV=production
CMD ["node", "src/index.js"]
