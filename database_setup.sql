-- ==================== RESTAURANT MANAGEMENT SYSTEM ====================
-- DATABASE SETUP SCRIPT
-- MySQL Database Creation and Table Setup
-- ===========================================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS restaurant_ms;
USE restaurant_ms;

-- ===========================================================================
-- 1. STAFF TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Staff (
    StaffID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Role ENUM('admin', 'manager', 'chef', 'cashier') NOT NULL,
    SalaryPerDay INT NOT NULL,
    Username VARCHAR(50) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    DateJoined DATE DEFAULT CURDATE(),
    Status ENUM('active', 'inactive') DEFAULT 'active',
    ContactNumber VARCHAR(10),
    EmailAddress VARCHAR(100)
);

-- Insert Sample Staff Data
INSERT INTO Staff (Name, Role, SalaryPerDay, Username, Password, DateJoined, Status) VALUES
('Admin User', 'admin', 1000, 'admin', 'admin123', '2024-01-01', 'active'),
('John Manager', 'manager', 500, 'manager', 'mgr123', '2024-01-05', 'active'),
('Mike Chef', 'chef', 400, 'chef', 'chef123', '2024-01-10', 'active'),
('Sarah Cashier', 'cashier', 350, 'cashier', 'cash123', '2024-01-15', 'active'),
('Robert Chef Assistant', 'chef', 350, 'chef2', 'chef456', '2024-02-01', 'active');

-- ===========================================================================
-- 2. ATTENDANCE TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Attendance (
    AttendanceID INT PRIMARY KEY AUTO_INCREMENT,
    StaffID INT NOT NULL,
    Date DATE NOT NULL,
    Status ENUM('Present', 'Absent', 'Leave', 'Half-Day') NOT NULL,
    CheckInTime TIME,
    CheckOutTime TIME,
    Notes TEXT,
    FOREIGN KEY (StaffID) REFERENCES Staff(StaffID) ON DELETE CASCADE,
    UNIQUE KEY unique_attendance (StaffID, Date),
    INDEX idx_staffid_attendance (StaffID),
    INDEX idx_date_attendance (Date)
);

-- Insert Sample Attendance Data
INSERT INTO Attendance (StaffID, Date, Status, CheckInTime, CheckOutTime, Notes) VALUES
(2, '2024-12-03', 'Present', '09:00:00', '18:00:00', ''),
(3, '2024-12-03', 'Present', '08:30:00', '17:30:00', ''),
(4, '2024-12-03', 'Absent', NULL, NULL, 'Sick leave'),
(5, '2024-12-03', 'Present', '09:15:00', '17:45:00', ''),
(2, '2024-12-02', 'Present', '09:00:00', '18:00:00', ''),
(3, '2024-12-02', 'Present', '08:30:00', '17:30:00', '');

-- ===========================================================================
-- 3. RESTAURANT_TABLE TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS RestaurantTable (
    TableNo INT PRIMARY KEY,
    Capacity INT NOT NULL,
    Status ENUM('free', 'occupied', 'reserved', 'maintenance') DEFAULT 'free',
    LastCleaned TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    Notes TEXT,
    Location VARCHAR(50),
    INDEX idx_status_table (Status)
);

-- Insert Sample Table Data
INSERT INTO RestaurantTable (TableNo, Capacity, Status, Location) VALUES
(1, 4, 'free', 'Window Side'),
(2, 4, 'occupied', 'Near Counter'),
(3, 6, 'free', 'Corner'),
(4, 2, 'occupied', 'Bar Area'),
(5, 8, 'free', 'VIP Section'),
(6, 4, 'reserved', 'Near Entrance'),
(7, 2, 'free', 'Waiting Area'),
(8, 6, 'free', 'Outdoor Patio');

-- ===========================================================================
-- 4. MENU TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Menu (
    MenuID INT PRIMARY KEY AUTO_INCREMENT,
    ItemName VARCHAR(100) NOT NULL,
    Category ENUM('Main Course', 'Appetizer', 'Beverages', 'Desserts', 'Sides', 'Breads') NOT NULL,
    Description TEXT,
    Price DECIMAL(8, 2) NOT NULL,
    Availability ENUM('available', 'unavailable') DEFAULT 'available',
    PrepTime INT COMMENT 'Preparation time in minutes',
    Quantity INT DEFAULT 0 COMMENT 'Stock quantity',
    DateAdded TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    LastModified TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category_menu (Category),
    INDEX idx_availability_menu (Availability)
);

-- Insert Sample Menu Data
INSERT INTO Menu (ItemName, Category, Description, Price, PrepTime, Quantity, Availability) VALUES
-- Main Courses
('Biryani', 'Main Course', 'Fragrant basmati rice cooked with meat and spices', 250, 30, 50, 'available'),
('Butter Chicken', 'Main Course', 'Tender chicken in creamy tomato sauce', 300, 25, 40, 'available'),
('Dal Makhani', 'Main Course', 'Creamy lentil curry with butter and cream', 200, 20, 60, 'available'),
('Paneer Tikka', 'Main Course', 'Marinated paneer grilled to perfection', 280, 22, 35, 'available'),

-- Appetizers
('Samosa', 'Appetizer', 'Crispy pastry with spiced potato filling', 80, 15, 100, 'available'),
('Pakora', 'Appetizer', 'Battered and deep-fried vegetables', 100, 10, 80, 'available'),
('Momos', 'Appetizer', 'Steamed dumplings with meat or vegetable filling', 120, 12, 60, 'available'),

-- Beverages
('Coke', 'Beverages', 'Cold carbonated beverage', 50, 2, 200, 'available'),
('Mango Lassi', 'Beverages', 'Refreshing yogurt-based mango drink', 80, 5, 100, 'available'),
('Masala Chai', 'Beverages', 'Aromatic Indian spiced tea', 40, 8, 150, 'available'),
('Fresh Orange Juice', 'Beverages', 'Freshly squeezed orange juice', 90, 3, 50, 'available'),

-- Desserts
('Gulab Jamun', 'Desserts', 'Soft milk solids in sugar syrup', 120, 10, 40, 'available'),
('Kheer', 'Desserts', 'Rice pudding with nuts and raisins', 100, 15, 30, 'available'),
('Jalebi', 'Desserts', 'Crispy pretzel-shaped fried pastry in sugar syrup', 80, 8, 50, 'available'),

-- Breads
('Naan', 'Breads', 'Indian flatbread cooked in tandoor', 30, 5, 80, 'available'),
('Roti', 'Breads', 'Traditional wheat flatbread', 20, 3, 100, 'available'),
('Paratha', 'Breads', 'Layered flatbread with butter', 40, 6, 70, 'available');

-- ===========================================================================
-- 5. ORDERS TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Orders (
    OrderID INT PRIMARY KEY AUTO_INCREMENT,
    TableNo INT NOT NULL,
    OrderTime TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    Status ENUM('Pending', 'Cooking', 'Ready', 'Delivered', 'Paid', 'Cancelled') DEFAULT 'Pending',
    TotalAmount DECIMAL(10, 2),
    ChefAssigned INT,
    PaymentMethod ENUM('Cash', 'Card', 'Online', 'Pending'),
    Discount INT DEFAULT 0 COMMENT 'Discount percentage',
    Tax DECIMAL(8, 2),
    FinalAmount DECIMAL(10, 2),
    DeliveryTime TIMESTAMP NULL,
    PaymentTime TIMESTAMP NULL,
    FOREIGN KEY (TableNo) REFERENCES RestaurantTable(TableNo) ON DELETE CASCADE,
    FOREIGN KEY (ChefAssigned) REFERENCES Staff(StaffID),
    INDEX idx_tableno_orders (TableNo),
    INDEX idx_status_orders (Status),
    INDEX idx_ordertime_orders (OrderTime)
);

-- Insert Sample Order Data
INSERT INTO Orders (TableNo, OrderTime, Status, TotalAmount, ChefAssigned, Discount, Tax) VALUES
(2, '2024-12-03 12:30:00', 'Cooking', 550, 3, 0, 27.50),
(4, '2024-12-03 12:45:00', 'Ready', 400, 3, 10, 20),
(1, '2024-12-03 13:00:00', 'Paid', 300, 5, 0, 15),
(3, '2024-12-03 13:15:00', 'Pending', 280, NULL, 0, 14);

-- ===========================================================================
-- 6. ORDER_ITEMS TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS OrderItems (
    ItemID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    MenuID INT NOT NULL,
    Quantity INT NOT NULL,
    UnitPrice DECIMAL(8, 2) NOT NULL,
    TotalPrice DECIMAL(10, 2),
    SpecialRequests TEXT,
    Status ENUM('Pending', 'Preparing', 'Ready', 'Served') DEFAULT 'Pending',
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID) ON DELETE CASCADE,
    FOREIGN KEY (MenuID) REFERENCES Menu(MenuID),
    INDEX idx_orderid_items (OrderID),
    INDEX idx_menuid_items (MenuID)
);

-- Insert Sample Order Items
INSERT INTO OrderItems (OrderID, MenuID, Quantity, UnitPrice, TotalPrice, SpecialRequests, Status) VALUES
(1, 1, 2, 250, 500, 'Less spicy', 'Preparing'),
(1, 4, 1, 50, 50, '', 'Pending'),
(2, 2, 1, 300, 300, 'Extra sauce', 'Ready'),
(2, 6, 1, 120, 120, '', 'Ready'),
(3, 1, 1, 250, 250, '', 'Served'),
(3, 8, 1, 50, 50, '', 'Served'),
(4, 3, 1, 200, 200, 'Low salt', 'Pending'),
(4, 9, 1, 80, 80, '', 'Pending');

-- ===========================================================================
-- 7. PAYMENT TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Payment (
    PaymentID INT PRIMARY KEY AUTO_INCREMENT,
    OrderID INT NOT NULL,
    Amount DECIMAL(10, 2) NOT NULL,
    PaymentMethod ENUM('Cash', 'Card', 'Online', 'UPI') NOT NULL,
    PaymentDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CashierID INT,
    TransactionID VARCHAR(50),
    Status ENUM('Successful', 'Failed', 'Pending') DEFAULT 'Successful',
    CardNumber VARCHAR(20),
    Notes TEXT,
    FOREIGN KEY (OrderID) REFERENCES Orders(OrderID),
    FOREIGN KEY (CashierID) REFERENCES Staff(StaffID),
    INDEX idx_orderid_payment (OrderID),
    INDEX idx_paymentdate_payment (PaymentDate)
);

-- Insert Sample Payment Data
INSERT INTO Payment (OrderID, Amount, PaymentMethod, CashierID, TransactionID, Status) VALUES
(3, 315, 'Cash', 4, 'TXN001', 'Successful'),
(2, 360, 'Card', 4, 'TXN002', 'Successful');

-- ===========================================================================
-- 8. SALARY TABLE
-- ===========================================================================
CREATE TABLE IF NOT EXISTS Salary (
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
    Status ENUM('Paid', 'Pending', 'Processing') DEFAULT 'Pending',
    Notes TEXT,
    FOREIGN KEY (StaffID) REFERENCES Staff(StaffID),
    INDEX idx_staffid_salary (StaffID),
    UNIQUE KEY unique_salary (StaffID, Month, Year)
);

-- Insert Sample Salary Data
INSERT INTO Salary (StaffID, Month, Year, BaseSalary, Bonus, Deduction, TotalDaysWorked, FinalSalary, Status) VALUES
(2, 12, 2024, 15000, 500, 0, 22, 15500, 'Pending'),
(3, 12, 2024, 12000, 300, 0, 20, 12300, 'Pending'),
(4, 12, 2024, 10500, 200, 0, 19, 10700, 'Pending'),
(5, 12, 2024, 10500, 0, 0, 18, 10500, 'Pending');

-- ===========================================================================
-- CREATE INDEXES FOR PERFORMANCE
-- ===========================================================================
CREATE INDEX idx_username_staff ON Staff(Username);
CREATE INDEX idx_role_staff ON Staff(Role);
CREATE INDEX idx_category_menu ON Menu(Category);
CREATE INDEX idx_status_table ON RestaurantTable(Status);

-- ===========================================================================
-- CREATE VIEWS FOR COMMON QUERIES
-- ===========================================================================

-- Active Staff View
CREATE OR REPLACE VIEW ActiveStaff AS
SELECT StaffID, Name, Role, SalaryPerDay, Username, Status
FROM Staff
WHERE Status = 'active';

-- Pending Orders View
CREATE OR REPLACE VIEW PendingOrders AS
SELECT o.OrderID, o.TableNo, o.OrderTime, o.Status, o.TotalAmount
FROM Orders o
WHERE o.Status IN ('Pending', 'Cooking', 'Ready');

-- Daily Sales View
CREATE OR REPLACE VIEW DailySales AS
SELECT DATE(p.PaymentDate) AS SaleDate, COUNT(*) AS TotalTransactions, SUM(p.Amount) AS TotalAmount
FROM Payment p
WHERE p.Status = 'Successful'
GROUP BY DATE(p.PaymentDate);

-- ===========================================================================
-- STORED PROCEDURES
-- ===========================================================================

-- Calculate Staff Salary
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS CalculateStaffSalary(IN staffid INT, IN month INT, IN year INT)
BEGIN
    DECLARE daysWorked INT;
    DECLARE dailyRate INT;
    DECLARE totalSalary DECIMAL(10, 2);
    
    -- Get daily rate
    SELECT SalaryPerDay INTO dailyRate FROM Staff WHERE StaffID = staffid;
    
    -- Count working days
    SELECT COUNT(*) INTO daysWorked 
    FROM Attendance 
    WHERE StaffID = staffid 
    AND MONTH(Date) = month 
    AND YEAR(Date) = year 
    AND Status IN ('Present', 'Half-Day');
    
    -- Calculate total salary
    SET totalSalary = daysWorked * dailyRate;
    
    -- Insert or update salary record
    INSERT INTO Salary (StaffID, Month, Year, BaseSalary, TotalDaysWorked, FinalSalary, Status)
    VALUES (staffid, month, year, daysWorked * dailyRate, daysWorked, totalSalary, 'Pending')
    ON DUPLICATE KEY UPDATE 
    BaseSalary = daysWorked * dailyRate,
    TotalDaysWorked = daysWorked,
    FinalSalary = totalSalary;
END //
DELIMITER ;

-- ===========================================================================
-- GRANT PERMISSIONS (Optional - Adjust as needed)
-- ===========================================================================
-- GRANT ALL PRIVILEGES ON restaurant_ms.* TO 'rms_user'@'localhost' IDENTIFIED BY 'rms_password';
-- FLUSH PRIVILEGES;

-- ===========================================================================
-- VERIFICATION QUERIES
-- ===========================================================================
-- Run these queries to verify your setup:
-- 
-- SELECT COUNT(*) FROM Staff;
-- SELECT COUNT(*) FROM Menu;
-- SELECT COUNT(*) FROM RestaurantTable;
-- SELECT * FROM Orders;
-- SELECT * FROM Payment;
-- 
-- ===========================================================================

SET FOREIGN_KEY_CHECKS = 1;

-- ==================== DATABASE SETUP COMPLETE ====================
-- All tables, sample data, and procedures have been created successfully!
-- Next Steps:
-- 1. Connect your backend application to this database
-- 2. Update connection strings in your application config
-- 3. Test with sample data
-- 4. Deploy to production
-- ===================================================================
