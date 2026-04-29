# curaLinc 🩺

**curaLinc** is a full-stack Doctor Appointment Booking System built using the MERN stack. It enables patients to book appointments, doctors to manage schedules and earnings, and admins to control the entire platform with secure role-based access.

---

## 🚀 Features

### 👤 Patient

* Register/Login securely
* Browse doctors by specialization
* Book and manage appointments
* Online payment for appointments

### 🩺 Doctor

* Secure login dashboard
* View and manage appointments
* Update profile and availability
* Track earnings

### 🛠️ Admin

* Manage doctors (add/update/remove)
* Manage patients and appointments
* Monitor system activity

---

## 🔐 Authentication & Security

* JWT-based authentication
* Role-Based Access Control (RBAC)
* Protected routes for Patient, Doctor, and Admin

---

## 💳 Payment Integration

* Integrated online payment gateway (e.g., Razorpay/Stripe)
* Secure payment verification

---

## 🛠 Tech Stack

**Frontend**

* React.js
* Tailwind CSS
* Axios

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB (Mongoose)

**Authentication**

* JSON Web Token (JWT)
* Bcrypt

---


## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/RaniSahu1/CuraLinc.git
cd curaLinc
```

---

### 2️⃣ Backend Setup

```
cd backend
npm install
npm start
```

---

### 3️⃣ Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔐 Environment Variables

Create a `.env` file in the backend folder:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_secret_key
```

---

## 📌 Future Improvements

* Real-time notifications (Socket.io)
* Appointment reminders (Email/SMS)
* Doctor rating & reviews
* Advanced search & filters

---

## 👩‍💻 Author

**Rani Sahu**
📍 Noida, India
🔗 GitHub: https://github.com/RaniSahu1

---

## ⭐ Show Your Support

If you like this project, consider giving it a ⭐ on GitHub!
