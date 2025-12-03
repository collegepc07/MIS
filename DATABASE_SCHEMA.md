# 🍽️ RESTAURANT MANAGEMENT SYSTEM - DATABASE SCHEMA

## 📋 Overview
This document describes the complete database structure for the Restaurant Management System (RMS) project. The system uses 6 main tables to manage staff, customers, menus, orders, and transactions.

---

## 📊 DATABASE TABLES

### 1️⃣ **STAFF TABLE**
Stores information about all employees in the restaurant.

```sql
CREATE TABLE Staff (
    StaffID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Role ENUM('admin', 'manager', 'chef', 'cashier') NOT NULL,
    SalaryPerDay INT NOT NULL,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    DateJoined DATE,
    Status ENUM('active', 'inactive') DEFAULT 'active',
    ContactNumber VARCHAR(10)
);
```

**Sample Data:**
| StaffID | Name | Role | SalaryPerDay | Username | Status |
|---------|------|------|-------------|----------|--------|
| 1 | John Manager | manager | 500 | manager | active |
| 2 | Mike Chef | chef | 400 | chef | active |
| 3 | Sarah Cashier | cashier | 350 | cashier | active |
| 4 | Admin User | admin | 1000 | admin | active |

---

### 2️⃣ **ATTENDANCE TABLE**
Tracks daily attendance of staff members.

```sql
CREATE TABLE Attendance (
    AttendanceID INT PRIMARY KEY AUTO_INCREMENT,
    StaffID INT NOT NULL,
    Date DATE NOT NULL,
    Status ENUM('Present', 'Absent', 'Leave') NOT NULL,
    CheckInTime TIME,
    CheckOutTime TIME,
    FOREIGN KEY (StaffID) REFERENCES Staff(StaffID) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (StaffID, Date)
);
```

**Sample Data:**
| AttendanceID | StaffID | Date | Status | CheckInTime | CheckOutTime |
|--------------|---------|------|--------|-------------|--------------|
| 1 | 1 | 2024-12-03 | Present | 09:00:00 | 18:00:00 |
| 2 | 2 | 2024-12-03 | Present | 08:30:00 | 17:30:00 |
| 3 | 3 | 2024-12-03 | Absent | NULL | NULL |

---

### 3️⃣ **RESTAURANT_TABLE TABLE**
Stores table information and their current status.

```sql
CREATE TABLE RestaurantTable (
    TableNo INT PRIMARY KEY,
    Capacity INT NOT NULL,
    Status ENUM('free', 'occupied', 'reserved', 'maintenance') DEFAULT 'free',
    LastCleaned TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Notes TEXT
);
```

**Sample Data:**
| TableNo | Capacity | Status | LastCleaned |
|---------|----------|--------|-------------|
| 1 | 4 | free | 2024-12-03 12:00:00 |
| 2 | 4 | occupied | 2024-12-03 12:15:00 |
| 3 | 6 | free | 2024-12-03 11:45:00 |
| 4 | 2 | occupied | 2024-12-03 12:30:00 |

---

### 4️⃣ **MENU TABLE**
Contains all food and beverage items available in the restaurant.

```sql
CREATE TABLE Menu (
    MenuID INT PRIMARY KEY AUTO_INCREMENT,
    ItemName VARCHAR(100) NOT NULL,
    Category ENUM('Main Course', 'Appetizer', 'Beverages', 'Desserts', 'Sides') NOT NULL,
    Description TEXT,
    Price DECIMAL(8, 2) NOT NULL,
    Availability ENUM('available', 'unavailable') DEFAULT 'available',
    PrepTime INT,
    DateAdded TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    LastModified TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Sample Data:**
| MenuID | ItemName | Category | Price | Availability | PrepTime |
|--------|----------|----------|-------|--------------|----------|
| 1 | Biryani | Main Course | 250 | available | 30 |
| 2 | Butter Chicken | Main Course | 300 | available | 25 |
| 3 | Dal Makhani | Main Course | 200 | available | 20 |
| 4 | Coke | Beverages | 50 | available | 2 |
| 5 | Mango Lassi | Beverages | 80 | available | 5 |
| 6 | Gulab Jamun | Desserts | 120 | available | 10 |

---

### 5️⃣ **ORDERS TABLE**
Stores order information for each table.

```sql
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY AUTO_INCREMENT,
    TableNo INT NOT NULL,
    OrderTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Pending', 'Cooking', 'Ready', 'Delivered', 'Paid') DEFAULT 'Pending',
    TotalAmount DECIMAL(10, 2),
    ChefAssigned INT,
    PaymentMethod ENUM('Cash', 'Card', 'Online', 'Pending'),
    Discount INT DEFAULT 0,
    Tax DECIMAL(8, 2),
    FinalAmount DECIMAL(10, 2),
    FOREIGN KEY (TableNo) REFERENCES RestaurantTable(TableNo),
    FOREIGN KEY (ChefAssigned) REFERENCES Staff(StaffID)
);
```

**Sample Data:**
| OrderID | TableNo | OrderTime | Status | TotalAmount | ChefAssigned | Discount |
|---------|---------|-----------|--------|-------------|--------------|----------|
| 1 | 2 | 2024-12-03 12:30:00 | Cooking | 550 | 2 | 0 |
| 2 | 4 | 2024-12-03 12:45:00 | Ready | 400 | 2 | 10 |

---

### 6️⃣ **ORDER_ITEMS TABLE**
Stores individual items in each order.

```sql
CREATE TABLE OrderItems (
    ItemID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    MenuID INT NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(8, 2) NOT NULL,
    TotalPrice DECIMAL(10, 2),
    SpecialRequests TEXT,
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID) ON DELETE CASCADE,
    FOREIGN KEY (MenuID) REFERENCES Menu(MenuID)
);
```

**Sample Data:**
| ItemID | OrderID | MenuID | Quantity | UnitPrice | TotalPrice |
|--------|---------|--------|----------|-----------|------------|
| 1 | 1 | 1 | 2 | 250 | 500 |
| 2 | 1 | 4 | 1 | 50 | 50 |
| 3 | 2 | 2 | 1 | 300 | 300 |
| 4 | 2 | 6 | 1 | 120 | 120 |

---

### 7️⃣ **PAYMENT TABLE**
Tracks all payment transactions.

```sql
CREATE TABLE Payment (
    PaymentID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    Amount DECIMAL(10, 2) NOT NULL,
    PaymentMethod ENUM('Cash', 'Card', 'Online') NOT NULL,
    PaymentDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CashierID INT,
    TransactionID VARCHAR(50),
    Status ENUM('Successful', 'Failed', 'Pending') DEFAULT 'Successful',
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID),
    FOREIGN KEY (CashierID) REFERENCES Staff(StaffID)
);
```

---

### 8️⃣ **SALARY TABLE**
Records salary calculations and payments for staff.

```sql
CREATE TABLE Salary (
    SalaryID INT PRIMARY KEY AUTO_INCREMENT,
    StaffID INT NOT NULL,
    Month INT NOT NULL,
    Year INT NOT NULL,
    BaseSalary DECIMAL(10, 2),
    Bonus DECIMAL(10, 2) DEFAULT 0,
    Deduction DECIMAL(10, 2) DEFAULT 0,
    TotalDaysWorked INT,
    FinalSalary DECIMAL(10, 2),
    PaymentDate DATE,
    Status ENUM('Paid', 'Pending') DEFAULT 'Pending',
    FOREIGN KEY (StaffID) REFERENCES Staff(StaffID),
    UNIQUE KEY unique_salary (StaffID, Month, Year)
);
```

---

## 🔗 ENTITY-RELATIONSHIP DIAGRAM (Text Version)

```
┌─────────────────┐
│     STAFF       │
├─────────────────┤
│ StaffID (PK)    │
│ Name            │
│ Role            │
│ SalaryPerDay    │◄─────────────────┐
│ Username        │                  │
│ Password        │                  │
└─────────────────┘                  │
        │                            │
        │                            │ Foreign Key
        │                            │
        ├──────────────┬─────────────┤
        │              │             │
        │              │             │
        ▼              ▼             ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ ATTENDANCE   │ │   PAYMENT    │ │   SALARY     │
├──────────────┤ ├──────────────┤ ├──────────────┤
│ AttendanceID │ │ PaymentID    │ │ SalaryID     │
│ StaffID (FK) │ │ OrderID (FK) │ │ StaffID (FK) │
│ Date         │ │ Amount       │ │ Month/Year   │
│ Status       │ │ Method       │ │ TotalSalary  │
└──────────────┘ └──────────────┘ └──────────────┘
                        ▲
                        │ Foreign Key
                        │
                  ┌─────────────┐
                  │   ORDERS    │
                  ├─────────────┤
                  │ OrderID(PK) │
                  │ TableNo(FK) │
                  │ OrderTime   │
                  │ Status      │
                  │ Total       │
                  └─────────────┘
                        ▲
                        │ Foreign Key
                        │
                  ┌─────────────────┐      ┌─────────────┐
                  │ ORDER_ITEMS     │◄─────│    MENU     │
                  ├─────────────────┤      ├─────────────┤
                  │ ItemID (PK)     │      │ MenuID(PK)  │
                  │ OrderID (FK)    │      │ ItemName    │
                  │ MenuID (FK)     │      │ Category    │
                  │ Quantity        │      │ Price       │
                  └─────────────────┘      └─────────────┘
                        ▲
                        │
                        │ Foreign Key
                        │
                  ┌──────────────────┐
                  │ RESTAURANT_TABLE │
                  ├──────────────────┤
                  │ TableNo (PK)     │
                  │ Capacity         │
                  │ Status           │
                  └──────────────────┘
```

---

## 📝 SQL RELATIONSHIPS & CONSTRAINTS

### Foreign Key Relationships:
1. **Attendance** → **Staff** (One-to-Many)
2. **Orders** → **RestaurantTable** (Many-to-One)
3. **Orders** → **Staff** (Many-to-One) - Chef Assignment
4. **OrderItems** → **Orders** (Many-to-One)
5. **OrderItems** → **Menu** (Many-to-One)
6. **Payment** → **Orders** (One-to-One)
7. **Payment** → **Staff** (Many-to-One) - Cashier
8. **Salary** → **Staff** (Many-to-One)

---

## 🔐 SECURITY CONSIDERATIONS

1. **Password Hashing:** Store passwords as hashed values (bcrypt/SHA256)
2. **Role-Based Access Control (RBAC):** Enforce permissions based on staff role
3. **Audit Trail:** Log all critical operations (deletions, modifications)
4. **Transaction Safety:** Use database transactions for payment processing

---

## 📈 INDEX STRATEGY

Create indexes for frequently queried columns:

```sql
-- Performance Indexes
CREATE INDEX idx_staffid_attendance ON Attendance(StaffID);
CREATE INDEX idx_tableno_orders ON Orders(TableNo);
CREATE INDEX idx_orderid_items ON OrderItems(OrderID);
CREATE INDEX idx_ordertime ON Orders(OrderTime);
CREATE INDEX idx_paymentdate ON Payment(PaymentDate);
```

---

## 💾 BACKUP & MAINTENANCE

- **Daily Backups:** Automated daily backup of entire database
- **Archive:** Archive completed orders older than 1 year
- **Maintenance:** Regular VACUUM and ANALYZE operations
- **Log Files:** Maintain transaction logs for 3 months

---

## 🎯 FUTURE ENHANCEMENTS

- [ ] Customer loyalty program table
- [ ] Inventory management table
- [ ] Supplier management table
- [ ] Table reservation system
- [ ] Staff performance metrics
- [ ] Multi-branch support

