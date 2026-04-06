# Finance DashBoard System Backend

This project is a Backend project built using Nodejs and express.  
The features supported are
* User and Role management
* Financial Records management 
* Dashboard Summary

## Tech Stack
Database : Mysql  
Backend: Nodejs  
APIs Testing : Postman

<!-- ## Database Tables Schema
### Users Table
| column name | Data Type |
| :---------:| :----------:|
|email| varchar(50)|
password | varchar(300)|
|role | enum("VIEWER","ANALYST","ADMIN") default "VIEWER"|
|status|enum ("ACTIVE","INACTIVE") default "ACTIVE"|

### Recods Table
| column name | Data Type |
| :---------:| :----------:|
|fid| int  PK|
| type |enum("INCOME","EXPENSE") not null|
| amount | Decimal not null|
|category | varchar(50)|
| createdDate| Date default curr_date|
| description| Text| -->

## Project Structure
<pre>
Finance Dashboard System
├── controllers     # Delegating Business logic to Services
├── database        # Databse connection
├── middlewares     # custom Middlewares
├── routes          # Routing for API endpoints
├── services        # Business Logic
└── utils           # Custom Methods for Usecase
</pre>

## Project Setup and  Initialization
### Pre-requisites
* NodeJs
* Mysql or any other database
* Git

### Step-1 Clone the Repository
```bash
$ git clone https://github.com/your-username/your-repo.git
$ cd your-repo
```

### Step-2 Install Dependencies
```bash
$ npm install
```

### Step-3 Setup Environment Variables
Create a .env file in the root:
```bash
JWT_SECRET_KEY = jwt_secret_key
DB_HOST = your_db_host
DB_USER = DB_username
DB_PASSWORD = DB_Password
DB_DATABASE = DB_Name
```

### Step-4 Running the Application
For Production
```bash
$ npm start
```

For Development
```bash
$ npm run dev
```






