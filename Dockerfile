FROM node:22-alpine

LABEL io.modelcontextprotocol.server.name="io.github.viralradar-ai/viralradar-mcp"
LABEL org.opencontainers.image.source="https://github.com/viralradar-ai/viralradar-mcp"
LABEL org.opencontainers.image.description="ViralRadar MCP Server — Competitor Outlier Spy, Transcript & 3s Hook Miner"
LABEL org.opencontainers.image.licenses="MIT"

WORKDIR /app

COPY package.json tsconfig.json ./
COPY src ./src
COPY skill ./skill

RUN npm install && npm run build

ENTRYPOINT ["node", "dist/index.js"]
