# 🍽️ RESTAURANT MANAGEMENT SYSTEM
## Installation & System Requirements Guide

---

## 📋 TABLE OF CONTENTS
1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Database Setup](#database-setup)
4. [Configuration](#configuration)
5. [Troubleshooting](#troubleshooting)
6. [Quick Testing](#quick-testing)

---

## 🖥️ SYSTEM REQUIREMENTS

### Minimum Requirements (For Frontend Only)

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| **OS** | Windows 7+ / Mac OS X / Linux | Windows 10 / Mac OS Big Sur / Ubuntu 20.04 |
| **RAM** | 2 GB | 4 GB |
| **Storage** | 50 MB | 100 MB |
| **Browser** | Chrome 60+ / Firefox 55+ | Latest Chrome / Firefox / Edge / Safari |
| **Internet** | Not required (for demo) | Required (for backend/cloud) |

### Software Prerequisites

#### Option 1: Frontend Only (No Database)
- ✅ Web Browser (any modern browser)
- ✅ Text Editor (optional, for code review)
- ❌ No additional software needed

#### Option 2: With Local Database (MySQL)
- ✅ Web Browser
- ✅ **MySQL 8.0+** or **MariaDB 10.5+**
- ✅ **PHP 7.4+** (if using PHP backend)
- ✅ **Node.js 14+** (if using Node.js backend)

#### Option 3: Full Stack Deployment
- ✅ All of the above, plus:
- ✅ **Apache 2.4+** or **Nginx 1.18+**
- ✅ **Git** (for version control)
- ✅ **Composer** (if using PHP)
- ✅ **npm** (if using Node.js)

---

## 📥 INSTALLATION STEPS

### Step 1: Download Project Files

**Option A - Manual Download:**
1. Download all files from the project folder
2. Extract to your desired location
   - Example: `C:\Users\YourName\Documents\RMS`
   - Or: `/home/user/projects/RMS`

**Option B - Git Clone:**
```bash
git clone https://github.com/your-username/restaurant-management-system.git
cd restaurant-management-system
```

### Step 2: Verify Project Structure

After extraction, verify you have these files:

```
RMS/
├── index.html                  ✅ Main login page
├── styles.css                  ✅ CSS styling
├── script.js                   ✅ JavaScript logic
├── DATABASE_SCHEMA.md         ✅ Database documentation
├── PROJECT_DOCUMENTATION.md   ✅ Project details
├── README.md                   ✅ Quick start guide
├── INSTALLATION.md            ✅ This file
├── database_setup.sql         ✅ SQL setup script
└── .gitignore (optional)      ✅ Git ignore file
```

### Step 3: Open in Browser

**For Quick Demo (No Database):**

1. Navigate to the RMS folder
2. Right-click on `index.html`
3. Select "Open with" → Choose your browser
4. **OR** Double-click `index.html`

**For Web Server (Localhost):**

#### Using Python (Built-in)
```bash
# Python 3.x
python -m http.server 8000

# OR Python 2.x
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

#### Using Node.js
```bash
# Install http-server globally (one time)
npm install -g http-server

# Run in project directory
http-server

# Then visit: http://localhost:8080
```

#### Using PHP Built-in Server
```bash
# Navigate to project directory
cd path/to/RMS

# Start PHP server
php -S localhost:8000

# Then visit: http://localhost:8000
```

#### Using Apache (Linux/Mac/Windows)
1. Copy RMS folder to Apache root
   - Linux: `/var/www/html/rms/`
   - Mac: `/Library/WebServer/Documents/rms/`
   - Windows XAMPP: `C:\xampp\htdocs\rms\`
2. Visit: `http://localhost/rms/`

---

## 🗄️ DATABASE SETUP (Optional)

### For Production Use Only

#### Step 1: Install MySQL

**Windows:**
1. Download from https://dev.mysql.com/downloads/mysql/
2. Run installer and follow wizard
3. Remember root password

**Mac (Using Homebrew):**
```bash
brew install mysql
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

#### Step 2: Create Database

**Option A - Using MySQL Command Line:**

```bash
# Open MySQL terminal
mysql -u root -p

# Enter your root password
# Then execute:

CREATE DATABASE restaurant_ms;
USE restaurant_ms;

-- Run all commands from database_setup.sql
-- Copy and paste the entire content
```

**Option B - Using File Import:**

```bash
# From terminal/command prompt
mysql -u root -p restaurant_ms < database_setup.sql

# Enter root password when prompted
```

**Option C - Using GUI Tool (PHPMyAdmin or MySQL Workbench):**

1. Open PHPMyAdmin or MySQL Workbench
2. Click "Create Database" → Name: `restaurant_ms`
3. Select database
4. Go to "Import" → Select `database_setup.sql`
5. Click "Execute"

#### Step 3: Verify Database

```sql
-- These queries should return results:
SELECT * FROM Staff;
SELECT * FROM Menu;
SELECT * FROM RestaurantTable;
SELECT * FROM Orders;

-- Should show at least 5 records in each table
```

---

## ⚙️ CONFIGURATION

### Frontend Configuration (No Backend)

**No configuration needed!** Just open `index.html` in browser.

### Backend Configuration (With Database)

#### Step 1: Create Backend API

Create a file: `api/config.php` (if using PHP)

```php
<?php
// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', 'your_password');
define('DB_NAME', 'restaurant_ms');
define('DB_PORT', 3306);

// API Configuration
define('API_URL', 'http://localhost/rms/api/');
define('APP_ENV', 'development'); // 'production' or 'development'

// Error Reporting
if (APP_ENV === 'development') {
    error_reporting(E_ALL);
    ini_set('display_errors', 1);
} else {
    error_reporting(0);
    ini_set('display_errors', 0);
}

// CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Connect to Database
$conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, DB_PORT);

if ($conn->connect_error) {
    die(json_encode(['error' => 'Database connection failed: ' . $conn->connect_error]));
}

$conn->set_charset("utf8");
?>
```

#### Step 2: Update JavaScript

Modify `script.js` to connect to backend:

```javascript
// Replace demo data with API calls
const API_BASE = 'http://localhost/rms/api/';

async function fetchStaff() {
    try {
        const response = await fetch(API_BASE + 'staff.php');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching staff:', error);
    }
}
```

---

## 🐛 TROUBLESHOOTING

### Issue 1: Page Blank or Not Loading

**Solution:**
1. Check browser console (F12 → Console tab)
2. Verify all files are in the same directory
3. Try different browser
4. Clear browser cache (Ctrl+Shift+Delete)

### Issue 2: Buttons Not Working

**Solution:**
1. Check JavaScript console for errors
2. Verify `script.js` is loaded
3. Check browser compatibility
4. Disable browser extensions

### Issue 3: Styling Issues

**Solution:**
1. Verify `styles.css` is in same folder as `index.html`
2. Check file names are exact (case-sensitive on Linux)
3. Clear CSS cache
4. Try different browser

### Issue 4: Database Connection Error

**Solution:**
```bash
# Verify MySQL is running
mysql -u root -p

# Should enter MySQL prompt. If not:
# - Windows: Start MySQL from Services
# - Mac: brew services start mysql
# - Linux: sudo service mysql start

# Check credentials
# - Default user: root
# - Default password: (blank) or 'root'
```

### Issue 5: Port Already in Use

**Solution:**
```bash
# If port 8000 is busy, use different port:
python -m http.server 8001

# Or for PHP
php -S localhost:8001

# Or for Node.js
http-server -p 8001
```

### Issue 6: Permission Denied

**Solution:**
```bash
# Linux/Mac - Add execute permission
chmod +x index.html
chmod +x styles.css
chmod +x script.js

# Or for entire folder
chmod -R 755 /path/to/rms
```

---

## ✅ QUICK TESTING

### Test 1: Frontend Functionality

1. Open `index.html` in browser
2. Login as Admin
   - Username: `admin`
   - Password: `admin123`
3. Click "Add Staff"
4. Fill form and submit
5. Verify staff appears in list
6. ✅ Success!

### Test 2: Table Login

1. Select "Table/Waiter" role
2. Enter table number: `1`
3. Click Login
4. Browse menu
5. Place order with 2 items
6. ✅ Success!

### Test 3: Order Processing

1. Login as Chef
2. View pending orders
3. Click "Update" on an order
4. Change status to "Ready"
5. Login as Cashier
6. Process payment
7. ✅ Success!

### Test 4: Reports

1. Login as Admin
2. Click "Sales Report"
3. Should show total orders and revenue
4. Click "Salary Report"
5. Should show staff salary breakdown
6. ✅ Success!

---

## 🚀 OPTIMIZATION TIPS

### For Better Performance

1. **Enable Browser Caching**
   - Add to `.htaccess` (Apache):
   ```apache
   <IfModule mod_expires.c>
     ExpiresActive On
     ExpiresByType text/css "access plus 1 year"
     ExpiresByType text/javascript "access plus 1 year"
   </IfModule>
   ```

2. **Minify Files** (Optional)
   - Use online tools to compress CSS/JS
   - Or use build tools like webpack/gulp

3. **Enable GZIP Compression**
   ```apache
   <IfModule mod_deflate.c>
     AddOutputFilterByType DEFLATE text/html text/plain
     AddOutputFilterByType DEFLATE text/css text/javascript
   </IfModule>
   ```

4. **Use CDN for Large Assets** (Future)
   - Host CSS/JS on CDN
   - Reduces server load

---

## 📱 MOBILE ACCESS

### Local Network Access

To access from other devices on same network:

1. **Find Your Computer IP:**
   - Windows: `ipconfig` → Look for IPv4 Address
   - Mac/Linux: `ifconfig` → Look for inet address

2. **Access from Mobile:**
   - Example: `http://192.168.1.100:8000`
   - Make sure firewall allows connection

3. **Enable in Router:**
   - Port forward (if needed)
   - Disable firewall temporarily (for testing)

---

## 🔒 SECURITY CHECKLIST

- [ ] Change default passwords (production)
- [ ] Use HTTPS/SSL certificates
- [ ] Enable password hashing (bcrypt)
- [ ] Implement input validation
- [ ] Use prepared statements (SQL)
- [ ] Enable CORS restrictions
- [ ] Set up firewall rules
- [ ] Regular security updates
- [ ] Backup database daily
- [ ] Monitor access logs

---

## 📊 PERFORMANCE METRICS

### Target Performance:
- Page Load Time: < 2 seconds
- Time to Interactive: < 3 seconds
- Database Query Time: < 100ms
- API Response Time: < 500ms

### Test with:
- Google Chrome DevTools (F12)
- Lighthouse (Chrome → Audits)
- GTmetrix (https://gtmetrix.com/)
- Load testing tools

---

## 📞 SUPPORT RESOURCES

- **Browser DevTools:** F12 or Right-click → Inspect
- **MySQL Documentation:** https://dev.mysql.com/doc/
- **JavaScript Console:** Browser DevTools → Console
- **Error Logs:** Check server/browser console

---

## ✨ YOU'RE ALL SET!

Your Restaurant Management System is ready:

✅ **Frontend:** Open `index.html`
✅ **Demo Data:** Pre-loaded
✅ **All Roles:** Functional
✅ **Database:** SQL script ready

**Next Steps:**
1. Test the application thoroughly
2. Connect backend when ready
3. Customize for your restaurant
4. Deploy to production

---

**Created:** December 3, 2024
**Last Updated:** December 3, 2024
**Version:** 1.0
**Status:** ✅ Ready for Use

For questions or issues, refer to the troubleshooting section above.

Enjoy! 🍽️

