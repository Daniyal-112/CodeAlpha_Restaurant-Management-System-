```
#1 Restaurant Management System 
A simple backend application for managing restaurant operations including menu management, table handling, orders, reservations, inventory tracking, and reporting features.

The system allows restaurant staff to manage daily operations efficiently, while admins can access reporting features like daily sales and stock alerts.

#2 Features

- Add and view menu items
- Manage restaurant tables
- Place and complete orders
- Reserve tables
- Automatic table availability update on order completion
- Manage inventory (add & update stock)
- Daily sales reporting (admin only)
- Low stock alerts (admin only)
- Simple admin access control using middleware
- Clean MVC structure

#3 Technologies Used

- Node.js – JavaScript runtime
- Express.js – Backend framework
- MongoDB – Database
- Mongoose – MongoDB object modeling
- dotenv – Environment variable management
- CORS – Cross-origin resource sharing

#4 API Endpoints

1 Menu Routes (/api/menu)

- POST / – Add menu item (admin only)
- GET / – Get all menu items

2 Table Routes (/api/tables)

- POST / – Add table
- GET / – Get all tables

3 Order Routes (/api/orders)

- POST / – Place order
- PUT /:id/complete – Complete order
- GET /daily-sales – Daily sales report (admin only)

4 Reservation Routes (/api/reservations)

- POST / – Reserve table

5 Inventory Routes (/api/inventory)

- POST / – Add inventory item (admin only)
- PUT /:id – Update inventory (admin only)
- GET /low-stock – Low stock alert (admin only)

#5 Folder Structure

Task-3
├─ app.js
├─ config
│  └─ db.js
├─ controllers
│  ├─ inventoryController.js
│  ├─ menuController.js
│  ├─ orderController.js
│  ├─ reservationController.js
│  └─ tableController.js
├─ middleware
│  └─ adminMiddleware.js
├─ models
│  ├─ inventory.js
│  ├─ menu.js
│  ├─ order.js
│  ├─ reservation.js
│  └─ table.js
├─ package-lock.json
├─ package.json
├─ routes
│  ├─ inventoryRoutes.js
│  ├─ menuRoutes.js
│  ├─ orderRoutes.js
│  ├─ reservationRoutes.js
│  └─ tableRoutes.js
└─ server.js

```