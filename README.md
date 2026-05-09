# SDR Security API Verification System

## Overview

The SDR Security API Verification System is a secure device authentication platform designed to simulate defense-level verification workflows.
The system validates devices using Device ID and API Key authentication through backend-driven verification.
The project is built using Angular, Spring Boot, REST APIs, H2 Database, and Docker.

# Features

- Secure Device Verification
- Backend Validation
- Admin Dashboard
- Device Registration
- Dynamic Verification Results
- Verification Logging
- REST API Communication
- Responsive UI

# System Workflow

1. User enters Device ID and API Key
2. Angular frontend sends request to backend API
3. Spring Boot backend validates credentials
4. Backend checks device records
5. System returns APPROVED or REJECTED response
6. Frontend dynamically displays result

# Technologies Used

## Frontend
- Angular
- TypeScript
- HTML
- CSS

## Backend
- Spring Boot
- Java
- REST APIs

## Database
- H2 Database

## Deployment
- Docker

# Project Structure

sdr-security-api/

├── frontend/

├── backend/

# How to Run the Frontend

1. Open frontend folder

2. Install dependencies:

npm install

3. Start Angular server:

ng serve

4. Open browser:

http://localhost:4200


# How to Run the Backend

1. Open backend folder

2. Run Spring Boot server:

mvn spring-boot:run

3. Backend runs on:

http://localhost:8080


# API Workflow

Frontend communicates with backend using REST APIs.

The backend validates:
- Device ID
- API Key

and returns verification status dynamically.


# Future Enhancements

- MySQL Integration
- JWT Authentication
- Real-time Monitoring
- Cloud Deployment
- Enhanced Security Layers


# Author

Pallak Khullar

B.Tech ECE
