# HomeCraft MERN

เว็บออกแบบบ้านแบบ MERN Stack: React + Express + MongoDB พร้อมหน้า Home และ DetailRoom, animation, room templates, design assets และ API backend จริง

## Run

```bash
npm run install:all
copy server\.env.example server\.env
npm run seed
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000/api

ถ้ายังไม่ได้เปิด MongoDB หน้าเว็บจะใช้ fallback data จาก frontend ก่อน แต่ backend/seed จะต้องใช้ MongoDB ที่ `MONGO_URI`
