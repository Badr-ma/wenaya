FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

# Optional build arguments (public settings only, never secrets). A value that is passed is kept for both the
# build and the running server; one that is not passed is left alone, so an existing .env still applies.
# Do not turn these into ENV lines: an empty ENV value hides the one in .env.
# Indexing stays off unless WENAYA_INDEXABLE=true is set for production.
ARG WENAYA_INDEXABLE
ARG NEXT_PUBLIC_SITE_URL
ARG WENAYA_API_URL
ARG NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL
ARG NEXT_PUBLIC_PAYMENTS_PUBLIC_URL
RUN for name in WENAYA_INDEXABLE NEXT_PUBLIC_SITE_URL WENAYA_API_URL NEXT_PUBLIC_PAYMENTS_YOLO_PUBLIC_URL NEXT_PUBLIC_PAYMENTS_PUBLIC_URL; do \
      eval "value=\${$name:-}"; \
      if [ -n "$value" ]; then printf '\n%s=%s\n' "$name" "$value" >> .env.production.local; else unset "$name"; fi; \
    done; \
    NODE_OPTIONS="--max-old-space-size=6144" npm run build

EXPOSE 3006

CMD ["npm", "run", "start"]