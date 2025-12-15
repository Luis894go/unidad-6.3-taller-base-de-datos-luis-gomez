# Consumir una API con React (mínimo) + Docker (Nginx)

Este proyecto es **mínimo** y funciona con:
- React + Vite + TypeScript
- Docker multi-stage (Node build + Nginx serve)

## 1) Correr en desarrollo (sin Docker)
```bash
npm install
npm run dev
```
Abre: http://localhost:5173

## 2) Build y correr con Docker (producción)
Construir:
```bash
docker build -t react-vite-nginx .
```
Ejecutar:
```bash
docker run -p 8080:80 react-vite-nginx
```
Abre: http://localhost:8080

## Qué hace la app
En pantalla muestra:
- Un contador
- Un botón para **consultar una API pública** de ejemplo (JSONPlaceholder) y listar usuarios.
