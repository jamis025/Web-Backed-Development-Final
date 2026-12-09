# Apex Auto Sales — Used Car Dealership Web Application

## 1. Project Description
Apex Auto Sales is a full-stack, server-side rendered web application built with Node.js, Express, EJS, and PostgreSQL. It allows public visitors to browse pre-owned vehicles by category and price, inspect vehicle details, and submit contact inquiries. Registered customers can leave reviews and schedule/track multi-stage vehicle service requests, while dealership employees and owners manage inventory, moderate reviews, and update service workflows through role-based dashboards.

## 2. Database Schema (ERD)
![Database ERD](docs/erd.png)

## 3. User Roles
* **Standard User (`user`)**: Can browse inventory, submit contact inquiries, create/edit/delete their own vehicle reviews, and submit service requests while viewing their status history.
* **Employee (`employee`)**: Inherits standard user capabilities plus access to the Staff Dashboard to edit vehicle prices/descriptions/availability, moderate (delete) inappropriate reviews, view contact submissions, and advance service requests through `Submitted` -> `In Progress` -> `Completed`.
* **Owner (`owner`)**: Full administrative control. Inherits all employee permissions plus the ability to add/delete vehicles, add/edit/delete vehicle categories, and manage user roles.

## 4. Test Account Credentials
*(All test accounts use the standard course test password)*
* **Owner**: `owner@dealership.com`
* **Employee**: `employee@dealership.com`
* **Standard User**: `customer@dealership.com`

## 5. Known Limitations
* Vehicle images currently accept external image URLs rather than direct binary file uploads to cloud storage.
