FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY src ./src
COPY public ./public
COPY tests ./tests
COPY cypress ./cypress
COPY playwright.config.ts ./
COPY cypress.config.js ./
COPY .mocharc.json ./

# Build TypeScript
RUN npm run build

# Expose port
EXPOSE 3000

# Start application
CMD ["npm", "start"]
