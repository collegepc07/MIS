# 🍽️ Restaurant Management System - README

## Quick Start Guide

Welcome to the **Restaurant Management System (RMS)** - A comprehensive web-based MIS project for restaurant operations management.

---

## 📁 Project Structure

```
RMS/
├── index.html                    # Login page & main entry point
├── styles.css                    # Complete styling
├── script.js                     # All functionality
├── DATABASE_SCHEMA.md           # Database design & schema
├── PROJECT_DOCUMENTATION.md     # Complete project docs
└── README.md                    # This file
```

---

## 🚀 Quick Start

### 1. **Open the Application**
Simply open `index.html` in your web browser:
- Double-click `index.html`, OR
- Right-click → Open with Browser

### 2. **Login with Demo Accounts**

**Admin Account:**
```
Username: admin
Password: admin123
```

**Manager Account:**
```
Username: manager
Password: mgr123
```

**Chef Account:**
```
Username: chef
Password: chef123
```

**Cashier Account:**
```
Username: cashier
Password: cash123
```

**Table Login:**
- Select "Table/Waiter" role
- Enter table number (1-4 for demo)
- No password required

### 3. **Explore Features**

#### 🔐 **Admin Dashboard**
- Add/delete staff members
- Manage restaurant tables
- Manage menu items
- Generate sales and salary reports

#### 👨‍💼 **Manager Dashboard**
- Mark staff attendance
- Calculate monthly salaries
- Monitor staff activity

#### 🍽️ **Table Dashboard**
- Browse menu items
- Place orders
- Request bill

#### 👨‍🍳 **Chef Dashboard**
- View pending orders
- Update order status
- Notify waiters

#### 💰 **Cashier Dashboard**
- Process payments
- Generate receipts
- View daily sales

---

## 📊 Sample Data

The system comes pre-loaded with demo data:

### Restaurants Tables:
- Table 1: Capacity 4 (Free)
- Table 2: Capacity 4 (Occupied)
- Table 3: Capacity 6 (Free)
- Table 4: Capacity 2 (Occupied)

### Menu Items:
| Item | Price | Category |
|------|-------|----------|
| Biryani | ₹250 | Main Course |
| Butter Chicken | ₹300 | Main Course |
| Dal Makhani | ₹200 | Main Course |
| Coke | ₹50 | Beverages |
| Mango Lassi | ₹80 | Beverages |
| Gulab Jamun | ₹120 | Desserts |

### Staff:
- John Manager (Manager)
- Mike Chef (Chef)
- Sarah Cashier (Cashier)

---

## 🎯 Key Features

✅ **Multi-Role System**
- 5 different user roles with unique permissions
- Role-based access control

✅ **Order Management**
- Real-time order processing
- Order status tracking (Pending → Cooking → Ready → Paid)
- Special requests support

✅ **Staff Management**
- Add/edit/delete staff
- Attendance tracking
- Salary calculation based on days worked

✅ **Billing System**
- Automatic bill calculation
- Tax calculation (5%)
- Discount support
- Multiple payment methods (Cash/Card/Online)
- Receipt generation

✅ **Reports**
- Sales reports
- Salary reports
- Daily summaries

---

## 🔄 Typical Workflow

### Order Processing Flow:
```
1. Table places order
   ↓
2. Chef receives order and starts cooking
   ↓
3. Chef marks order as "Ready"
   ↓
4. Cashier processes payment
   ↓
5. Receipt generated and order marked as "Paid"
```

### Staff Workflow:
```
1. Manager marks attendance
   ↓
2. System tracks working days
   ↓
3. Manager calculates monthly salary
   ↓
4. Admin generates salary report
```

---

## 💻 Browser Compatibility

- ✅ Google Chrome (Latest)
- ✅ Mozilla Firefox (Latest)
- ✅ Microsoft Edge (Latest)
- ✅ Safari (Latest)

---

## 📱 Responsive Design

- ✅ Desktop (1920x1080 and above)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)

---

## 🔒 Security Features

- User authentication
- Role-based access control
- Session management
- Password protection (demo uses plain text for learning)

---

## 🗄️ Database Schema

Comprehensive database design with 8 tables:
1. **Staff** - Employee information
2. **Attendance** - Attendance records
3. **RestaurantTable** - Table management
4. **Menu** - Food items
5. **Orders** - Order information
6. **OrderItems** - Order item details
7. **Payment** - Payment records
8. **Salary** - Salary information

See `DATABASE_SCHEMA.md` for complete details.

---

## 📖 Documentation

For detailed project information, see:
- **DATABASE_SCHEMA.md** - Complete database design
- **PROJECT_DOCUMENTATION.md** - Full project documentation

---

## 🧪 Testing the System

### Test Case 1: Complete Order Processing
1. Login as Table (Table 1)
2. Place an order (Biryani + Coke)
3. Login as Chef
4. Update order status (Cooking → Ready)
5. Login as Cashier
6. Process payment
7. Verify bill calculation

### Test Case 2: Staff Management
1. Login as Admin
2. Add new staff member
3. View staff list
4. Delete staff member

### Test Case 3: Attendance & Salary
1. Login as Manager
2. Mark attendance for staff
3. Calculate salary based on attendance
4. Generate report

---

## 🚀 Deployment Instructions

### For Local Testing:
1. Open `index.html` in browser
2. All data stored in browser memory (session)

### For Production:
1. Setup MySQL database
2. Create backend API (Node.js/PHP/Python)
3. Update connection strings
4. Deploy on web server (Apache/Nginx)
5. Enable HTTPS/SSL

---

## ⚠️ Important Notes

- **Data Persistence:** Currently, all data is stored in browser memory and will be lost on page refresh (for demo purposes)
- **For Production:** Connect to real database and backend server
- **Password Security:** Use bcrypt hashing in production
- **Demo Mode:** This is a fully functional prototype

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✓ Multi-tier architecture
- ✓ Role-based access control
- ✓ Real-time order management
- ✓ Database design and modeling
- ✓ Business logic implementation
- ✓ Responsive UI design
- ✓ User authentication
- ✓ System reporting

---

## 📞 Support

For questions or issues:
1. Check `PROJECT_DOCUMENTATION.md`
2. Review the code comments in `script.js`
3. Verify browser compatibility

---

## 📋 Checklist for Presentation

- ✅ All 5 user roles working
- ✅ Order processing workflow complete
- ✅ Billing system functional
- ✅ Staff management operational
- ✅ Reports generation working
- ✅ Database schema documented
- ✅ Project documentation complete
- ✅ UI responsive and user-friendly

---

## 🎉 Ready to Use!

Your Restaurant Management System is fully functional and ready for:
- ✅ Project demonstration
- ✅ Class presentation
- ✅ Further development
- ✅ Database integration
- ✅ Backend integration

---

**Created:** December 3, 2024
**Status:** ✅ Complete & Ready for Presentation
**Version:** 1.0

Enjoy your Restaurant Management System! 🍽️

