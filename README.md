# 🔐 Auth Backend - Email OTP bilan Ro'yhatdan O'tish

## 📁 Loyiha tuzilmasi

```
auth-backend/
├── config/
│   └── db.js              # MongoDB ulanish
├── controllers/
│   └── authController.js  # Barcha logika
├── middleware/
│   └── auth.js            # JWT himoya
├── models/
│   └── User.js            # Foydalanuvchi modeli
├── routes/
│   └── auth.js            # Route-lar
├── utils/
│   ├── email.js           # Email yuborish
│   └── helpers.js         # JWT va OTP yaratish
├── .env.example           # Environment o'zgaruvchilar namunasi
├── package.json
└── server.js              # Asosiy fayl
```

---

## 🚀 O'rnatish

### 1. Paketlarni o'rnatish
```bash
npm install
```

### 2. `.env` fayl yaratish
```bash
cp .env.example .env
```
Keyin `.env` faylni to'ldiring.

### 3. Gmail sozlamalari
Gmail App Password olish uchun:
1. Google Account → Security → 2-Step Verification yoqing
2. Security → App passwords → "Mail" tanlang
3. Hosil bo'lgan 16 ta belgili parolni `EMAIL_PASS` ga kiriting

### 4. Serverni ishga tushirish
```bash
# Oddiy
npm start

# Development (auto-restart)
npm run dev
```

---

## 📡 API Endpoints

### Base URL: `http://localhost:5000/api/auth`

---

### 1. Ro'yhatdan O'tish
**POST** `/register`
```json
{
  "name": "Ali Valiyev",
  "email": "ali@example.com",
  "password": "parol123"
}
```
**Javob:** Email ga 6 xonali OTP yuboriladi

---

### 2. OTP Tasdiqlash
**POST** `/verify-otp`
```json
{
  "email": "ali@example.com",
  "otp": "123456"
}
```
**Javob:** JWT token va foydalanuvchi ma'lumotlari

---

### 3. OTP Qayta Yuborish
**POST** `/resend-otp`
```json
{
  "email": "ali@example.com"
}
```

---

### 4. Login
**POST** `/login`
```json
{
  "email": "ali@example.com",
  "password": "parol123"
}
```
**Javob:** JWT token

---

### 5. Parolni Unutdim
**POST** `/forgot-password`
```json
{
  "email": "ali@example.com"
}
```
**Javob:** Email ga reset link yuboriladi (15 daqiqa amal qiladi)

---

### 6. Parolni Tiklash
**PUT** `/reset-password/:token`
```json
{
  "password": "yangiparol123"
}
```

---

### 7. Profilni Ko'rish (Himoyalangan)
**GET** `/me`

Header:
```
Authorization: Bearer <jwt_token>
```

---

## 🛡️ Xavfsizlik Xususiyatlari

- ✅ Parollar **bcrypt** bilan hash qilinadi
- ✅ JWT token autentifikatsiyasi
- ✅ OTP 10 daqiqada muddati tugaydi
- ✅ Reset token 15 daqiqada muddati tugaydi
- ✅ **Rate limiting** - spam himoyasi
- ✅ Forgot password da xavfsiz javob (email bor/yo'qligini bildirmaydi)

---

## 🔧 Frontend Integratsiya

### Ro'yhatdan o'tish jarayoni:
1. `/register` → OTP yuboriladi
2. `/verify-otp` → Tasdiqlash → Token olish
3. Tokenni `localStorage`ga saqlash

### Reset parol jarayoni:
1. `/forgot-password` → Email yuboriladi
2. Foydalanuvchi linkni bosadi → Frontendda `/reset-password/:token` sahifasi
3. Yangi parolni `/reset-password/:token` ga PUT so'rov orqali yuborish

### Himoyalangan routelarga so'rov:
```javascript
fetch('/api/auth/me', {
  headers: {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  }
})
```
