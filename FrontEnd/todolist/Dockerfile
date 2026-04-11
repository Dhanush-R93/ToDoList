FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# --- MODIFIED: Receive variable from GitHub Actions ---
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Vite uses the ENV above during this build step
RUN npm run build

RUN npm install -g serve

# Standard port for your frontend container
EXPOSE 5000

CMD ["serve", "-s", "dist", "-l", "5000"]