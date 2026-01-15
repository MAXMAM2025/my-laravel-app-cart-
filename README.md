# Laravel E-commerce Task (Cart & Inventory Management)

A robust Laravel-based shopping cart system featuring real-time inventory tracking, automated email notifications, and daily sales reporting.

## 🚀 Features

- **Authentication**: Secure user login/registration using Laravel Starter Kit.
- **Database-Driven Cart**: Cart items are associated with the authenticated user and stored in the database (not session-based).
- **Inventory Management**: Automatically decrements stock levels upon successful checkout.
- **Low Stock Notifications**: Triggered via **Laravel Queues** to notify admin when a product's stock is empty/low.
- **Daily Sales Report**: A **Scheduled Task (Cron Job)** that compiles and emails daily sales statistics.
- **Localization**: Multi-language support (AR, EN, FR, DE).

## 🛠️ Tech Stack

- **Backend**: Laravel 12
- **Frontend**: React (Inertia.js)
- **Styling**: Tailwind CSS
- **Database**: MySQL
- **Queue Driver**: Database

## ⚙️ Installation & Setup

1. **Clone the repository**:
    ```bash
    git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)
    cd YOUR_REPO_NAME
    ```
