# Home Music Server



## About the Project

This is a simple music player for home network. It started out as a personal project to practice React and learn about basic networking.



### Functions

- User registration
- Admin role support for user and music file management
- Music file upload
- Music search
- Music playback
- Playlists



### Supported audio file types

- .mp3
- .aac
- .m4a



## Built With

- React
- NestJS
- Docker



## Getting Started

### Prerequisites

Install Docker

- Windows: https://docs.docker.com/desktop/setup/install/windows-install/
- Mac: https://docs.docker.com/desktop/setup/install/mac-install/
- Linux: https://docs.docker.com/desktop/setup/install/linux/



### Installation

1. Clone the repo.

```
git clone https://github.com/rheey90/home-server.git
```

2. Set .env files.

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
VITE_BACKEND_BASE_URL=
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

3. For NGINX_PORTS, bind your server's actual LAN IP.

```
NGINX_PORTS={Your server's LAN IP}:80:80
```

4. Set firewall.
5. Run Docker.

```
./home-server

docker compose up -d
```



### Initial Setup

1. On your browser and open http://{your server's LAN IP}:80.
2. Click 'Click here to sign up'.
3. Sign up.
4. Connect to the database through Postgres CLI or database program of your choice (ex. DBeaver).
5. Run select * from "user".
6. Change "isActive" to true for the account you created. Also, change the role to ADMIN if you want to make the account admin.
7. Log in and start using.



## Roadmap

- [ ] Add support for mobile devices.
