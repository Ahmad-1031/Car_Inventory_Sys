
# AutoVault 

## Live Application



>**AutoVault Live Application https://car-inventory-sys.onrender.com**

User registration is currently not implemented. However, demonstration accounts have been created for three different dealerships, each with an Administrator, Manager and Staff account.

### AutoVault Tralee

| Role | Email |
|------|-------|
| Administrator | ahmadadmin@autovault.com |
| Manager | traleemanager@autovault.com |
| Staff | traleestaff@autovault.com |

### AutoVault Killarney

| Role | Email |
|------|-------|
| Administrator | user@autovault.com |
| Manager | killarneymanager@autovault.com |
| Staff | killarneystaff@autovault.com |

### AutoVault Cork

| Role | Email |
|------|-------|
| Administrator | corkadmin@autovault.com |
| Manager | corkmanager@autovault.com |
| Staff | corkstaff@autovault.com |

**Demo Password:** Provided separately to the lecturer.

These accounts allow users to explore the different user permissions and organisation-level data isolation implemented within the application.

## About the Project

AutoVault is a full-stack web application designed to help car dealerships manage their vehicle inventories.

The application supports multiple dealerships, each with its own inventory and employees. Users can view, search, add, edit and delete vehicles depending on their assigned permissions.


## Features

- User authentication using Passport.js, with hashed and salted passwords.
- User login and logout functionality.
- Persistent session storage using MongoDB and Connect-Mongo.
- Role-based access control (Administrator, Manager and Staff).
- Support for multiple dealerships within a single application.
- Organisation-level isolation of users and vehicle inventories.
- Vehicle inventory management (Create, Read, Update and Delete).
- Vehicle search using single or multiple keywords.
- Administrator access to dealership user information.
- CSRF protection for form submissions.
- Automatic HTTP/HTTPS configuration for local development with(HTTPS with ssl cert option).
- Cloud deployment using Render and MongoDB Atlas.

## Technologies Used
Angular, Node.js, Express.js, Passport.js, OpenSSL, Pug, Bootstrap, MongoDB, MongoDB Atlas, Mongoose, Postman, Render, Git, GitHub


## Local Installation and Setup

### Prerequisites

Before running the project locally, ensure the following are available:

- Node.js (LTS version recommended)
- npm (included with Node.js)
- Git
- MongoDB Atlas account
- OpenSSL (optional, required only for local HTTPS)

Angular CLI is not required to run the application, as the compiled Angular frontend is already included in the repository.

### 1. Clone the Repository

Clone the repository using Git:

```bash
git clone https://github.com/Ahmad-1031/Car_Inventory_Sys.git
```

Navigate into the project directory:

```bash
cd Car_Inventory_Sys
```

### 2. Install Dependencies

From the project root, run:

```bash
npm install
```

This installs the dependencies required to run the application.

### 3. Configure MongoDB Atlas

1. Create an account on MongoDB Atlas.
2. Create a MongoDB project and cluster.
3. Create a database named `autovault_test`.
4. Create a database user with read and write permissions for the database.
5. Add your current IP address to the Network Access list.
6. Select Connect on your cluster.
7. Select Drivers and choose Node.js.
8. Copy the MongoDB connection string.

The database must be named `autovault_test`, as the database seeder is restricted to this database for safety purposes.

### 4. Configure Environment Variables

An `.env.example` file is provided in the project root.

Create a copy of this file and name it `.env`.

Configure the following environment variables:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER_ADDRESS/autovault_test?retryWrites=true&w=majority
SESSION_SECRET=your-generated-session-secret
NODE_ENV=development
SEED_USER_PASSWORD=your-chosen-test-password
```

Replace `USERNAME`, `PASSWORD` and `CLUSTER_ADDRESS` with your MongoDB Atlas database credentials and cluster address.

To generate a secure session secret, run:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value into `SESSION_SECRET`.

The `SEED_USER_PASSWORD` can be a password of your choice. This password will be assigned to all newly created demonstration accounts when the database seeder is executed.

The `.env` file is excluded from version control to prevent sensitive information from being exposed.

### 5. Seed the Database

Due to Registration not being setup
A database seeder is included to populate a fresh database with demonstration data.

From the project root, run:

```bash
node seed.js
```

The seeder creates:

- 3 user roles
- 3 dealership organisations
- 9 user accounts
- 9 vehicles


### Seeded User Accounts

| Organisation | Role | Email |
|--------------|------|-------|
| AutoVault Tralee | Administrator | traleeadmin@autovault.com |
| AutoVault Tralee | Manager | traleemanager@autovault.com |
| AutoVault Tralee | Staff | traleestaff@autovault.com |
| Killarney Auto Sales | Administrator | user@autovault.com |
| Killarney Auto Sales | Manager | killarneymanager@autovault.com |
| Killarney Auto Sales | Staff | killarneystaff@autovault.com |
| AutoVault Cork | Administrator | corkadmin@autovault.com |
| AutoVault Cork | Manager | corkmanager@autovault.com |
| AutoVault Cork | Staff | corkstaff@autovault.com |

All newly seeded accounts use the password specified in `SEED_USER_PASSWORD` in the `.env` file.

### 6. Run the Application

From the project root, run:

```bash
npm start
```

If SSL certificates are not present, the application automatically runs in HTTP development mode and displays a warning in the terminal.

Open the following address in your browser:

**http://localhost:3000**

Log in using one of the seeded user accounts.

There is no need to run `ng serve`, as the compiled Angular frontend is served directly by the Express application.

### 7. Enable HTTPS (Optional)

The application supports local HTTPS using a self-signed SSL certificate.

Windows users can use OpenSSL through Git Bash if Git for Windows is installed.

From the project root, create the SSL certificate directory:

```bash
mkdir -p sslcert
cd sslcert
```

Generate the private key and SSL certificate using Git Bash:

```bash
MSYS_NO_PATHCONV=1 openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

The directory should contain the following files:

```text
sslcert/
├── key.pem
└── cert.pem
```

Return to the project root:

```bash
cd ..
```

Start the application:

```bash
npm start
```

The application automatically detects the certificate files and starts the HTTPS server.

Open the following address:

**https://localhost**

Since the certificate is self-signed, the browser may display a security warning. On Windows, the certificate can be imported into the Trusted Root Certification Authorities certificate store to establish trust.

SSL certificates and private keys are excluded from version control.

### HTTP and HTTPS Configuration

| Environment | Protocol | Address |
|-------------|----------|---------|
| Local without SSL certificates | HTTP | http://localhost:3000 |
| Local with SSL certificates | HTTPS | https://localhost |
| Production | HTTPS | https://car-inventory-sys.onrender.com |

The application automatically configures secure session cookies depending on the active environment.

Local HTTP is restricted to localhost and is intended for development purposes only. Production HTTPS is managed by Render's reverse proxy.


## Project Structure

```text
Car_Inventory_Sys/
│
├── app_api/               # API routes, controllers and database models
│   ├── controllers/
│   ├── models/
│   └── routes/
│
├── app_server/            # Server-side application
│   ├── controllers/
│   ├── routes/
│   └── views/             # Pug templates
│
├── app_public/            # Compiled Angular frontend
├── autovault-public/      # Angular source code
├── middleware/            # Authentication, role and CSRF middleware
├── public/                
├── postman tests/         # Postman collection and environment files
├── sslcert/               # Optional local SSL certificates
│
├── app.js                 # Main application entry point
├── seed.js                # Database seeding script
```

The `.env`, `sslcert` and `node_modules` files and directories are excluded from version control and are configured or generated locally when required.

## Future Work


- **User Registration:** Allow new employees to register and request access to their dealership.
- **Registration Approval:** Allow authorised users to review, approve or reject registration requests.
- **User Management:** Extend the administrator dashboard to support user editing, removal and role management.
- **Vehicle Details:** Introduce individual vehicle details pages with additional specifications and image galleries.
- **Image Uploads:** Allow users to upload vehicle images instead of relying on external image URLs.
- **Advanced Search and Filtering:** Introduce filters for price, mileage, year, fuel type and transmission.
- **Inventory Status:** Allow vehicles to be marked as available, reserved or sold.
- **Dashboard and Analytics:** Provide dealership statistics, inventory valuations and vehicle availability information.
- **Additional Security:** Implement login rate limiting, password reset functionality and further input validation.
- **Automated Testing:** Expand the existing Postman tests and introduce automated integration and frontend testing.
