# Docker Commands Used

## Pull Nginx Image
```bash
docker pull nginx
```

## Run Container
```bash
docker run -d --name codealpha-webserver -p 8080:80 -v "<Project_Path>:/usr/share/nginx/html" nginx
```

## Check Running Containers
```bash
docker ps
```

## Stop Container
```bash
docker stop codealpha-webserver
```

## Start Container
```bash
docker start codealpha-webserver
```

## Remove Container
```bash
docker rm codealpha-webserver
```
