
# Get file .env
include .env
export $(shell sed 's/=.*//' .env)

# Folder constants
DOCKER_COMPOSE := docker-compose.yml
DOCKER_EXEC_APP := api_backend_service
DOCKER_EXEC_CACHE := redis-master

# Run auto
default:
	docker ps

run-build:
	sudo docker-compose -f $(DOCKER_COMPOSE) up -d --build
	make remove-image-none

run-dev:
	docker-compose -f $(DOCKER_COMPOSE) up -d

run-down:
	docker-compose -f $(DOCKER_COMPOSE) down

into-source:
	docker exec -it  $(DOCKER_EXEC_APP) sh

into-source-redis:
	docker exec -it  $(DOCKER_EXEC_CACHE) sh

remove-image-none:
	docker images --filter "dangling=true" -q --no-trunc | xargs -r docker rmi || true

update-registry: 
	docker build -t $(DOCKER_IMAGE_NAME) -f $(DOCKERFILE_PATH) .
	docker push $(DOCKER_IMAGE_NAME)

permision-script:
	sudo chmod -R $(PERMISSION_VALUE) script/

into-redis:
	docker exec -it -e REDISCLI_AUTH=$(REDIS_PASSWORD) $(DOCKER_EXEC_CACHE) redis-cli -h $(REDIS_HOST) -p $(REDIS_PORT)

measure-redis:
	docker container exec -it $(REDIS_HOST) redis-cli --latency

