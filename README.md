# 📝 Next.js + MySQL Task Management CRUD

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-blue)](https://nextjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)](https://www.mysql.com/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-green)](https://www.prisma.io/)

A simple **Task Management** application built with **Next.js 15**, **MySQL**, and **Prisma**, featuring full **CRUD functionality** (Create, Read, Update, Delete). This project demonstrates REST API usage with Axios and a responsive UI with Tailwind CSS.

---

## 🚀 Features

- Add a new task
- Edit existing tasks
- Delete tasks
- Mark tasks as done or pending
- Responsive table design with Tailwind CSS
- REST API powered by Next.js API Routes
- MySQL database integration via Prisma

---

## 🛠 Tech Stack

| Frontend | Backend | Database | ORM   | HTTP Client | Styling      |
|----------|---------|---------|-------|------------|-------------|
| Next.js  | Next.js | MySQL   | Prisma| Axios      | Tailwind CSS|

---

## ⚡ Setup & Installation
## install next and then install prisma and axios
```bash
npm i @prisma/client prisma axios
```
## Prisma Setup
```bash
npx prisma init
```

## And then setup DATABASEURL in .env
DATABASE_URL="mysql://root:password@localhost:3306/db_name"

## Generate prisma client
```bash
npx prisma generate
```


## and then create database and run
```bash
npx prisma migrate dev --name init
```
