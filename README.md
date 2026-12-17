# Home Music Server



## About the Project

---

This is a simple music player for home network. It started out as a personal project to practice React and learn about networking. 

Its functionalities includes creating accounts with roles including admin and user, uploading music files, and making playlists.

### Supported audio file types

- .mp3
- .aac
- .m4a



## Built With

---

- React
- NestJS
- Docker



## Getting Started

---

### Prerequisites

Install Docker

- Windows: https://docs.docker.com/desktop/setup/install/windows-install/
- Mac: https://docs.docker.com/desktop/setup/install/mac-install/
- Linux: https://docs.docker.com/desktop/setup/install/linux/



### Installation

1. Clone the repo.

```
https://github.com/rheey90/home-server.git
```

2. Set .env files

```
./home-server/.env

POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
POSTGRES_PORTS=
NGINX_PORTS=
```

```
./home-server/home-server-app/.env.production
VITE_BACKEND_BASE_URL= // match it with PREFIX in ./home-server/home-server-api/.env.production
```

```
./home-server/home-server-api/.env.production

PORT=
PREFIX=
ENABLE_CORS=
DATABASE_URL=
PASSWORD_SALT=
JWT_SECRET=
JWT_EXPIRES_IN=
UPLOAD_DIRECTORY=
STORAGE_DIRECTORY=
STREAM_SECRET=
```

3. Run Docker.

```
./home-server

docker compose up -d
```





