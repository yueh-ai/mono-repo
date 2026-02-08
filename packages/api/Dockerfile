# --- Stage 1: Build ---
FROM node:20-slim AS build

# Install pnpm
RUN corepack enable && corepack prepare pnpm@9 --activate

WORKDIR /app

# Copy workspace root files needed for install
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy package.json files for each workspace package (for dependency resolution)
COPY packages/shared/package.json packages/shared/
COPY packages/api/package.json packages/api/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY packages/shared/ packages/shared/
COPY packages/api/ packages/api/

# Build shared first, then api
RUN pnpm --filter @mono/shared build && pnpm --filter api build

# --- Stage 2: Production ---
FROM node:20-slim

WORKDIR /app

# Install pnpm for workspace install
RUN corepack enable && corepack prepare pnpm@9 --activate

# Copy workspace root files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Copy package.json files
COPY packages/shared/package.json packages/shared/
COPY packages/api/package.json packages/api/

# Install production dependencies only
RUN pnpm install --frozen-lockfile --prod

# Copy built output from build stage
COPY --from=build /app/packages/shared/dist packages/shared/dist
COPY --from=build /app/packages/api/dist packages/api/dist

EXPOSE 3001

CMD ["node", "packages/api/dist/index.js"]
