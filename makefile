
DOCKER_COMPOSE := docker-compose.yml
DOCKER_EXEC_APP := api_backend_service
DOCKER_EXEC_CACHE := redis-master

default:
	docker ps

run-build:
	sudo docker-compose -f $(DOCKER_COMPOSE) up -d --build

run-dev:
	sudo docker-compose -f $(DOCKER_COMPOSE) up -d

into-source:
	docker exec -it  $(DOCKER_EXEC_APP) sh

into-source-cache:
	docker exec -it  $(DOCKER_EXEC_CACHE) sh

# sudo chmod -R 755 script/