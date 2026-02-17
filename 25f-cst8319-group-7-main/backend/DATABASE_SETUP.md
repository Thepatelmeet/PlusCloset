# MySQL database setup for Plus Closet backend

## 1. Install and start MySQL

- **Windows:** Install [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) or use XAMPP/WAMP. Start the MySQL service (e.g. from Services, or XAMPP Control Panel).
- **Port:** Default is **3306**. Leave it unless you changed it.

## 2. Create the database (optional)

The app can create the database automatically. If you prefer to create it yourself, run in MySQL:

```sql
CREATE DATABASE IF NOT EXISTS plusclosetdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Or run the script: `backend/scripts/init-mysql.sql`

## 3. Set your MySQL credentials

Edit `backend/src/main/resources/application.properties` and set:

- `spring.datasource.url` – JDBC URL (default: `jdbc:mysql://localhost:3306/plusclosetdb?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC&createDatabaseIfNotExist=true`)
- `spring.datasource.username` – your MySQL user (e.g. `root`)
- `spring.datasource.password` – your MySQL password

**Or use environment variables** (no need to edit the file):

- `MYSQL_URL` – full JDBC URL
- `MYSQL_USER` – username
- `MYSQL_PASSWORD` – password

## 4. Restart the backend

After changing settings, restart Spring Boot:

```bash
cd backend
mvn spring-boot:run
```

## Common errors

| Error | Fix |
|-------|-----|
| "Connection refused" | Start the MySQL service; check that it listens on port 3306. |
| "Access denied" | Wrong username or password; update in `application.properties` or env. |
| "Unknown database 'plusclosetdb'" | Create the database (step 2) or ensure `createDatabaseIfNotExist=true` is in the URL. |
| "Communications link failure" | MySQL not running, or wrong host/port in the URL. |
