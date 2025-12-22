# RestroHub - Installation & Setup Guide

## Quick Installation (< 1 minute)

### Option 1: Direct Browser Opening
1. Unzip or navigate to the RestroHub folder
2. Double-click `index.html`
3. The system opens in your default browser
4. Start using with demo credentials!

### Option 2: Local Web Server (Recommended for Production)

#### Windows (Python)
```bash
# Open Command Prompt in RestroHub folder
python -m http.server 8000
# Visit: http://localhost:8000
```

#### Windows (Node.js)
```bash
# If you have Node.js installed
npx http-server
```

#### Mac/Linux
```bash
cd /path/to/RestroHub
python3 -m http.server 8000
# Or with Node.js:
npx http-server
```

#### Using a Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Automatically opens in browser at `http://localhost:5500`

---

## System Requirements

✅ **No server needed**  
✅ **No database installation needed**  
✅ **No backend setup required**  
✅ **Works completely offline**

### Minimum Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- 2 MB free storage (for browser localStorage)
- No special permissions needed
- No admin/root access required

### Recommended
- Modern browser (released within last 2 years)
- 10+ MB free storage for extended use
- Broadband internet (for remote access via HTTPS)

---

## First-Time Setup

### Step 1: Access the System
1. Open the system in your browser
2. You'll see the landing page with role buttons
3. All demo data is pre-loaded automatically

### Step 2: Admin Setup (Optional)
1. Click "Admin Panel" or use credentials: `admin / admin123`
2. Add your own:
   - Staff members (replace demo staff)
   - Tables (adjust quantity and capacity)
   - Menu items (add your restaurant's menu)

### Step 3: Create Logins for Staff
1. In Admin panel, add staff and they get auto-generated passwords
2. Share credentials with your team:
   - Manager gets manager panel access
   - Chef gets chef panel access
   - Cashier gets cashier panel access

### Step 4: Start Operations
1. Waiters use Table panel to take orders
2. Chef uses Chef panel to manage orders
3. Cashier uses Cashier panel for billing
4. Manager tracks attendance and salary

---

## Demo Walkthrough

### 1. Admin Panel (`admin / admin123`)
- **View**: Three cards for Staff, Tables, Menu
- **Add Staff**: Enter name, role, salary, username
- **Add Tables**: Enter table number and capacity
- **Add Menu**: Enter item name, category, price
- **Delete**: Click Delete button on any item

### 2. Manager Panel (`manager / mgr123`)
- **Attendance**: Mark staff present/absent/leave
- **Salary**: Calculate based on attendance records
- **View Records**: See all staff and their data

### 3. Chef Panel (`chef / chef123`)
- **Order Queue**: See all pending orders
- **Status Updates**: Click order to update status (Cooking → Ready)
- **Details**: View table number, items, and timing

### 4. Table/Waiter Panel (Table No: 1, 2, or 3)
- **Menu**: View all available items with prices
- **Place Order**: Click "Place Order", select quantities, submit
- **View Orders**: See all orders for your table

### 5. Cashier Panel (`cashier / cash123`)
- **View Orders**: See all orders ready for payment
- **Process**: Click "Process" on any order
- **Payment**: Apply discount, select payment method, confirm

---

## Customization Guide

### Change Colors
Edit `styles.css`, find `:root` section:
```css
:root {
    --color-primary: #6366f1;      /* Change this */
    --color-secondary: #8b5cf6;    /* And this */
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --info: #3b82f6;
}
```

### Change Restaurant Name
Edit `index.html`:
```html
<div class="site-brand">🍽️ Your Restaurant Name</div>
```

### Change Theme Colors
Edit `script.js` in the `applyAccent` function or use the color picker in the UI.

### Add More Demo Data
Edit `script.js` in the seeding section:
```javascript
DB.seedIfEmpty('menu', [
    { menuID: 1, name: 'Your Dish', price: 300, category: 'Your Category' },
    // Add more...
]);
```

### Change Default Credentials
Edit `script.js` in the users section:
```javascript
DB.seedIfEmpty('users', {
    admin: { password: 'your_new_password', role: 'admin', name: 'Admin' },
    // Change others...
});
```

---

## Data Management

### Backup Data
Your data is stored in browser localStorage. To backup:
1. Open browser Dev Tools (F12)
2. Application → Local Storage
3. Copy `rms_users`, `rms_staff`, `rms_orders`, etc.
4. Save to a text file

### Clear All Data
1. Open browser Dev Tools (F12)
2. Application → Local Storage
3. Right-click and delete all `rms_*` entries
4. Refresh page to reload demo data

### Transfer Data Between Browsers
1. Export from one browser (see Backup Data above)
2. Import by pasting in Dev Tools console:
```javascript
localStorage.setItem('rms_orders', '[...]');  // Paste exported data
```

---

## Deployment Options

### Option 1: Simple File Server
- Use Python/Node.js http.server (see Quick Installation)
- Share `index.html` and supporting files
- Accessible via `http://your-ip:8000`

### Option 2: Cloud Hosting
Upload files to:
- **GitHub Pages** (free, public)
- **Netlify** (free, simple deployment)
- **Vercel** (free, fast)
- **Firebase Hosting** (free tier available)
- **AWS S3 + CloudFront** (low cost)

### Option 3: Docker
Create a Dockerfile:
```dockerfile
FROM nginx:alpine
COPY index.html styles.css script.js /usr/share/nginx/html/
EXPOSE 80
```

Then:
```bash
docker build -t restrohub .
docker run -p 8000:80 restrohub
```

### Option 4: Behind a Reverse Proxy
Deploy with Nginx/Apache for:
- HTTPS support
- Load balancing
- Better security
- Multi-location support

---

## Troubleshooting

### Issue: Data lost after refresh
**Solution**: Check if localStorage is enabled in browser settings

### Issue: Theme not saving
**Solution**: Enable localStorage, check browser storage limits

### Issue: Slow performance
**Solution**: 
- Clear browser cache
- Close other tabs
- Use a modern browser
- Check available RAM

### Issue: Notification not showing
**Solution**:
- Check browser console for errors
- Ensure JavaScript is enabled
- Try a different browser

### Issue: Mobile layout broken
**Solution**:
- Ensure viewport meta tag is in HTML
- Check browser zoom is at 100%
- Try landscape orientation

---

## Maintenance

### Regular Tasks
- **Daily**: Backup orders in case of data loss
- **Weekly**: Review staff attendance records
- **Monthly**: Export reports and archive old orders
- **Quarterly**: Update menu and pricing

### Performance Tips
1. Periodically clear old orders from localStorage
2. Keep browser and OS updated
3. Monitor available disk space
4. Test on different browsers and devices

### Security Best Practices
1. Change default passwords immediately
2. Use HTTPS when deploying online
3. Limit access to authorized staff only
4. Regular backups of critical data
5. Audit access logs periodically

---

## Getting Help

### Check the Features Documentation
See `FEATURES.md` for detailed feature explanations.

### Common Questions

**Q: Will my data sync across devices?**  
A: No, localStorage is device-specific. For multi-device sync, consider a backend service.

**Q: Can I use this on mobile?**  
A: Yes! It's fully responsive and works on tablets and smartphones.

**Q: How much data can I store?**  
A: Typically 5-10MB per browser, enough for thousands of orders.

**Q: Is it secure for production?**  
A: For public internet, add authentication layer (HTTPS, basic auth, etc.).

**Q: Can I customize the interface?**  
A: Yes! All styling is in `styles.css` and easy to modify.

---

## System Information

**Technology Stack**:
- Frontend: HTML5, CSS3, ES6+ JavaScript
- Storage: Browser localStorage
- No external dependencies
- ~80KB total size

**Browser Compatibility**:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Opera 47+

**Recommended Configuration**:
- Modern SSD storage
- 4GB+ RAM
- High-speed internet (for cloud deployment)

---

**Version**: 2.0  
**Last Updated**: December 2024

