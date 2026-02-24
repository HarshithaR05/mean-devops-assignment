FROM node:18

WORKDIR /app

# Copy package.json and package-lock.json first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the backend code
COPY . .

# Expose port
EXPOSE 3000

# Start the backend (exec form is important)
CMD ["node", "server.js"]