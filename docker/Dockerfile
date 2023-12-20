FROM node:18-alpine

RUN \
    if [ ! -d /usr/src/app ]; then \
    mkdir -p /usr/src/app;\
    fi

WORKDIR /usr/src/app

COPY package.json ./

RUN yarn install --no-optional && \
    yarn cache clean

COPY . .

ARG PORT
ENV PORT $PORT

HEALTHCHECK --interval=60s --timeout=2s --retries=3 CMD sh -c "wget localhost:${PORT}/api/v1 -q -O - > /dev/null 2>&1"