// Single-file SPA script: storage-backed demo RMS

// Notification System
const notify = {
    show(message, type = 'success', duration = 3000) {
        const id = `notify-${Date.now()}`;
        const div = document.createElement('div');
        div.id = id;
        div.className = `notification alert alert-${type}`;
        div.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            max-width: 400px;
            z-index: 9999;
            animation: slideIn 250ms ease-out;
            box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        `;
        div.innerHTML = message;
        document.body.appendChild(div);
        
        if(duration > 0) {
            setTimeout(() => {
                div.style.animation = 'slideIn 250ms ease-in reverse';
                setTimeout(() => div.remove(), 250);
            }, duration);
        }
        return id;
    },
    success(msg, dur) { return this.show(msg, 'success', dur); },
    error(msg, dur) { return this.show(msg, 'error', dur); },
    info(msg, dur) { return this.show(msg, 'info', dur); }
};

const DB = {
    key(prefix) { return `rms_${prefix}`; },
    get(key, fallback) {
        try { const v = localStorage.getItem(this.key(key)); return v ? JSON.parse(v) : fallback; } catch(e){ return fallback; }
    },
    set(key, val) { localStorage.setItem(this.key(key), JSON.stringify(val)); },
    seedIfEmpty(key, value) { if(this.get(key, null) === null) this.set(key, value); }
};

// Seed demo data
DB.seedIfEmpty('users', {
    admin: { password: 'admin123', role: 'admin', name: 'Admin User' },
    manager: { password: 'mgr123', role: 'manager', name: 'Manager User' },
    chef: { password: 'chef123', role: 'chef', name: 'Chef User' },
    cashier: { password: 'cash123', role: 'cashier', name: 'Cashier User' }
});

DB.seedIfEmpty('staff', [
    { staffID: 1, name: 'John Manager', role: 'manager', salaryPerDay: 500, username: 'manager' },
    { staffID: 2, name: 'Mike Chef', role: 'chef', salaryPerDay: 400, username: 'chef' },
    { staffID: 3, name: 'Sarah Cashier', role: 'cashier', salaryPerDay: 350, username: 'cashier' }
]);

DB.seedIfEmpty('tables', [
    { tableNo: 1, capacity: 4, status: 'free' },
    { tableNo: 2, capacity: 4, status: 'occupied' },
    { tableNo: 3, capacity: 6, status: 'free' }
]);

DB.seedIfEmpty('menu', [
    { menuID: 1, name: 'Biryani', price: 250, category: 'Main Course' },
    { menuID: 2, name: 'Butter Chicken', price: 300, category: 'Main Course' },
    { menuID: 3, name: 'Dal Makhani', price: 200, category: 'Main Course' },
    { menuID: 4, name: 'Coke', price: 50, category: 'Beverages' },
    { menuID: 5, name: 'Mango Lassi', price: 80, category: 'Beverages' },
    { menuID: 6, name: 'Gulab Jamun', price: 120, category: 'Desserts' }
]);

DB.seedIfEmpty('orders', []);
DB.seedIfEmpty('attendance', []);

let currentUser = null;

// Helpers
function uid(list, idKey) { return (list && list.length) ? Math.max(...list.map(i => i[idKey])) + 1 : 1; }
function now() { return new Date().toLocaleString(); }

// ==================== THEME & ACCENT CONTROLS ====================

function hexShade(hex, percent) {
    const h = hex.replace('#','');
    const num = parseInt(h,16);
    let r = (num >> 16) + Math.round(2.55 * percent);
    let g = ((num >> 8) & 0x00FF) + Math.round(2.55 * percent);
    let b = (num & 0x0000FF) + Math.round(2.55 * percent);
    r = Math.max(0, Math.min(255, r));
    g = Math.max(0, Math.min(255, g));
    b = Math.max(0, Math.min(255, b));
    return `#${(r<<16 | g<<8 | b).toString(16).padStart(6,'0')}`;
}

function applyAccent(hex) {
    if(!hex) return;
    const secondary = hexShade(hex, -18);
    document.documentElement.style.setProperty('--color-accent', hex);
    document.documentElement.style.setProperty('--color-secondary', secondary);
    document.documentElement.style.setProperty('--gradient', `linear-gradient(135deg, ${hex} 0%, ${secondary} 100%)`);
    localStorage.setItem('accent', hex);
}

function setTheme(theme) {
    if(theme === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    updateThemeControlUI();
}

function updateThemeControlUI() {
    const btn = document.getElementById('themeToggle');
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    if(btn) btn.textContent = cur === 'dark' ? '☀️' : '🌙';
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedAccent = localStorage.getItem('accent') || getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#667eea';
    setTheme(savedTheme);
    applyAccent(savedAccent);
}

function wireThemeControls() {
    const t = document.getElementById('themeToggle');
    const p = document.getElementById('accentPicker');
    if(t) {
        t.removeEventListener('click', toggleTheme);
        t.addEventListener('click', toggleTheme);
    }
    if(p) {
        p.value = localStorage.getItem('accent') || getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#667eea';
        p.removeEventListener('input', onAccentInput);
        p.addEventListener('input', onAccentInput);
    }
    updateThemeControlUI();
}

function onAccentInput(e) { applyAccent(e.target.value); }

initTheme();

// ==================== ROUTER & UI BOOTSTRAP ====================

const app = document.getElementById('app');

function navigate(route) {
    if(route === 'landing') renderLanding();
    else if(route === 'admin') showLogin('admin');
    else if(route === 'manager') showLogin('manager');
    else if(route === 'table') showLogin('table');
    else if(route === 'chef') showLogin('chef');
    else if(route === 'cashier') showLogin('cashier');
}

document.addEventListener('click', (e) => {
    const btn = e.target.closest('.nav-btn');
    if(btn) navigate(btn.dataset.route);
});

function boot() {
    renderLanding();
    wireThemeControls();
}

// ==================== LANDING ====================

function renderLanding() {
    app.innerHTML = `
        <section class="hero">
            <div class="hero-card">
                <h2>Restaurant Management System</h2>
                <p>Modern, lightweight management for small restaurants. Manage staff, tables, menu, orders, and billing — all in your browser for demo and quick prototyping.</p>
                <div style="height:12px"></div>
                <div class="cta-list">
                    <button class="cta" onclick="navigate('admin')">Admin Panel</button>
                    <button class="cta" onclick="navigate('manager')">Manager Panel</button>
                    <button class="cta" onclick="navigate('table')">Table / Waiter</button>
                    <button class="cta" onclick="navigate('chef')">Chef View</button>
                    <button class="cta" onclick="navigate('cashier')">Cashier</button>
                </div>
            </div>
            <div>
                <div class="panel">
                    <h3>Quick Start</h3>
                    <p>Use demo credentials or quickly jump to a role. Data is stored in your browser using localStorage.</p>
                    <ul>
                        <li>Admin: <strong>admin / admin123</strong></li>
                        <li>Manager: <strong>manager / mgr123</strong></li>
                        <li>Chef: <strong>chef / chef123</strong></li>
                        <li>Cashier: <strong>cashier / cash123</strong></li>
                    </ul>
                </div>
                <div class="panel">
                    <h4>Seeded Data</h4>
                    <p>Staff, tables, and menu are pre-populated but editable in Admin.</p>
                </div>
            </div>
        </section>
    `;
    wireThemeControls();
}

// ==================== LOGIN / AUTH ====================

function showLogin(role) {
    const title = role === 'table' ? 'Table Login' : `${role[0].toUpperCase() + role.slice(1)} Login`;
    app.innerHTML = `
        <div class="panel">
            <h3>${title}</h3>
            <form id="roleLogin">
                ${role === 'table' ? `
                    <div class="form-group"><label>Table Number</label><input id="tableNo" type="number" min="1" required></div>
                ` : `
                    <div class="form-group"><label>Username</label><input id="username" required></div>
                    <div class="form-group"><label>Password</label><input id="password" type="password" required></div>
                `}
                <div style="display:flex;gap:10px;margin-top:12px;">
                    <button class="btn btn-primary" type="submit">Enter</button>
                    <button type="button" class="btn btn-secondary" onclick="renderLanding()">Back</button>
                </div>
            </form>
        </div>
    `;

    document.getElementById('roleLogin').addEventListener('submit', function(e){
        e.preventDefault();
        if(role === 'table') {
            const tableNo = parseInt(document.getElementById('tableNo').value);
            const tables = DB.get('tables', []);
            const t = tables.find(x => x.tableNo === tableNo);
            if(!t) { 
                notify.error('❌ Table not found — ask admin to add it');
                return; 
            }
            currentUser = { role: 'table', tableNo, name: `Table ${tableNo}` };
            notify.success(`✅ Welcome to Table ${tableNo}!`);
            setTimeout(() => renderTablePanel(), 300);
        } else {
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            const users = DB.get('users', {});
            if(users[username] && users[username].password === password && users[username].role === role) {
                currentUser = { username, role, name: users[username].name };
                notify.success(`✅ Welcome, ${users[username].name}!`);
                setTimeout(() => renderPanelForRole(role), 300);
            } else {
                notify.error('❌ Invalid credentials for this role');
            }
        }
    });

    wireThemeControls();
}

function renderPanelForRole(role) {
    if(role === 'admin') renderAdminPanel();
    else if(role === 'manager') renderManagerPanel();
    else if(role === 'chef') renderChefPanel();
    else if(role === 'cashier') renderCashierPanel();
}

function requireAuth(roleExpected) {
    if(!currentUser || currentUser.role !== roleExpected) {
        alert('Please login as ' + roleExpected);
        navigate('landing');
        return false;
    }
    return true;
}

function logout() { currentUser = null; renderLanding(); }

// ==================== ADMIN PANEL ====================

function renderAdminPanel() {
    if(!requireAuth('admin')) return;
    app.innerHTML = `
        <div style="display:flex;gap:18px;flex-direction:column;">
            <div style="display:flex;justify-content:space-between;align-items:center"><h3>Admin Panel</h3><button class="btn btn-secondary" onclick="logout()">Logout</button></div>
            <div class="grid-container">
                <div class="card"><h3>👨‍💼 Staff</h3><div id="staffArea"></div><hr><form id="addStaffForm"><div class="form-group"><input id="s_name" placeholder="Name" required></div><div class="form-group"><select id="s_role"><option value="manager">Manager</option><option value="chef">Chef</option><option value="cashier">Cashier</option></select></div><div class="form-group"><input id="s_salary" type="number" placeholder="Salary/Day" required></div><div class="form-group"><input id="s_username" placeholder="Username" required></div><button class="btn btn-primary" type="submit">Add</button></form></div>
                <div class="card"><h3>🍽️ Tables</h3><div id="tableArea"></div><hr><form id="addTableForm"><div class="form-group"><input id="t_no" type="number" placeholder="Table No" required></div><div class="form-group"><input id="t_capacity" type="number" placeholder="Capacity" required></div><button class="btn btn-primary" type="submit">Add</button></form></div>
                <div class="card"><h3>📄 Menu</h3><div id="menuArea"></div><hr><form id="addMenuForm"><div class="form-group"><input id="m_name" placeholder="Item Name" required></div><div class="form-group"><input id="m_category" placeholder="Category" required></div><div class="form-group"><input id="m_price" type="number" placeholder="Price" required></div><button class="btn btn-primary" type="submit">Add</button></form></div>
            </div>
        </div>
    `;
    renderStaffList(); renderTableList(); renderMenuList();
    document.getElementById('addStaffForm').addEventListener('submit', function(e){ 
        e.preventDefault(); 
        const s = DB.get('staff', []); 
        const name = document.getElementById('s_name').value.trim();
        s.push({ staffID: uid(s,'staffID'), name, role: document.getElementById('s_role').value, salaryPerDay: parseInt(document.getElementById('s_salary').value,10), username: document.getElementById('s_username').value.trim() }); 
        DB.set('staff', s); 
        const users = DB.get('users',{}); 
        const su = document.getElementById('s_username').value.trim(); 
        users[su] = { password: 'pass123', role: document.getElementById('s_role').value, name }; 
        DB.set('users', users); 
        renderStaffList(); 
        this.reset();
        notify.success(`✅ Staff "${name}" added successfully!`);
    });
    
    document.getElementById('addTableForm').addEventListener('submit', function(e){ 
        e.preventDefault(); 
        const t = DB.get('tables',[]); 
        const tableNo = parseInt(document.getElementById('t_no').value,10);
        t.push({ tableNo, capacity: parseInt(document.getElementById('t_capacity').value,10), status: 'free' }); 
        DB.set('tables', t); 
        renderTableList(); 
        this.reset();
        notify.success(`✅ Table ${tableNo} added successfully!`);
    });
    
    document.getElementById('addMenuForm').addEventListener('submit', function(e){ 
        e.preventDefault(); 
        const m = DB.get('menu',[]); 
        const name = document.getElementById('m_name').value.trim();
        m.push({ menuID: uid(m,'menuID'), name, category: document.getElementById('m_category').value.trim(), price: parseInt(document.getElementById('m_price').value,10) }); 
        DB.set('menu', m); 
        renderMenuList(); 
        this.reset();
        notify.success(`✅ Menu item "${name}" added successfully!`);
    });
    wireThemeControls();
}

function renderStaffList(){ const s = DB.get('staff',[]); let html = `<table><thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Salary</th><th>Action</th></tr></thead><tbody>`; s.forEach(x => html += `<tr><td>${x.staffID}</td><td>${x.name}</td><td>${x.role}</td><td>₹${x.salaryPerDay}</td><td><button class="btn btn-danger" onclick="deleteStaff(${x.staffID}, '${x.name}')">Delete</button></td></tr>`); html += `</tbody></table>`; document.getElementById('staffArea').innerHTML = html; }
function deleteStaff(id, name){ if(!confirm('Delete?')) return; DB.set('staff', DB.get('staff',[]).filter(s=>s.staffID!==id)); renderStaffList(); notify.success(`✅ Staff "${name}" deleted!`); }

function renderTableList(){ const t = DB.get('tables',[]); let html=`<table><thead><tr><th>Table</th><th>Capacity</th><th>Status</th><th>Action</th></tr></thead><tbody>`; t.forEach(x=> html+=`<tr><td>${x.tableNo}</td><td>${x.capacity}</td><td>${x.status}</td><td><button class="btn btn-danger" onclick="deleteTable(${x.tableNo})">Delete</button></td></tr>`); html+=`</tbody></table>`; document.getElementById('tableArea').innerHTML=html; }
function deleteTable(no){ if(!confirm('Delete?')) return; DB.set('tables', DB.get('tables',[]).filter(t=>t.tableNo!==no)); renderTableList(); notify.success(`✅ Table ${no} deleted!`); }

function renderMenuList(){ const m = DB.get('menu',[]); let html=`<table><thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Action</th></tr></thead><tbody>`; m.forEach(x=> html+=`<tr><td>${x.menuID}</td><td>${x.name}</td><td>${x.category}</td><td>₹${x.price}</td><td><button class="btn btn-danger" onclick="deleteMenu(${x.menuID}, '${x.name}')">Delete</button></td></tr>`); html+=`</tbody></table>`; document.getElementById('menuArea').innerHTML=html; }
function deleteMenu(id, name){ if(!confirm('Delete?')) return; DB.set('menu', DB.get('menu',[]).filter(m=>m.menuID!==id)); renderMenuList(); notify.success(`✅ Menu item "${name}" deleted!`); }

// ==================== MANAGER PANEL ====================

function renderManagerPanel(){ if(!requireAuth('manager')) return; const staff = DB.get('staff',[]); app.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h3>Manager Panel</h3><button class="btn btn-secondary" onclick="logout()">Logout</button></div><div class="grid-container"><div class="card"><h3>🕒 Attendance</h3><div id="attArea"></div><button class="btn btn-primary" onclick="openAttendanceModal()">Mark</button></div><div class="card"><h3>💰 Salary</h3><button class="btn btn-success" onclick="calculateSalaries()">Calculate</button></div></div><div id="attendanceModal" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('attendanceModal')">&times;</span><div class="modal-header">Mark Attendance</div><form id="attForm"><div class="form-group"><select id="attStaff">${staff.map(s=>`<option value="${s.staffID}">${s.name}</option>`).join('')}</select></div><div class="form-group"><input type="date" id="attDate" required></div><div class="form-group"><select id="attStatus"><option>Present</option><option>Absent</option><option>Leave</option></select></div><button class="btn btn-primary" type="submit">Save</button></form></div></div>`; viewAttendance(); document.getElementById('attForm').addEventListener('submit', function(e){ e.preventDefault(); const a = DB.get('attendance',[]); a.push({ attendanceID: uid(a,'attendanceID'), staffID: parseInt(document.getElementById('attStaff').value,10), date: document.getElementById('attDate').value, status: document.getElementById('attStatus').value}); DB.set('attendance', a); closeModal('attendanceModal'); viewAttendance(); }); wireThemeControls(); }

function openAttendanceModal(){ document.getElementById('attendanceModal').style.display='block'; }
function closeModal(id){ const el = document.getElementById(id); if(el) el.style.display='none'; }

function viewAttendance(){ const a = DB.get('attendance',[]); const s = DB.get('staff',[]); let html=`<table><thead><tr><th>Staff</th><th>Date</th><th>Status</th></tr></thead><tbody>`; a.forEach(r=>{ const st = s.find(x=>x.staffID===r.staffID); html+=`<tr><td>${st?st.name:'Unknown'}</td><td>${r.date}</td><td>${r.status}</td></tr>`; }); html+=`</tbody></table>`; document.getElementById('attArea').innerHTML = html; }

function calculateSalaries(){ const s = DB.get('staff',[]); const a = DB.get('attendance',[]); let res='💰 Monthly Salary:\n\n'; s.forEach(st=>{ const days = a.filter(x=>x.staffID===st.staffID && x.status==='Present').length; res += `${st.name}: ₹${st.salaryPerDay * days} (${days} days)\n`; }); alert(res); }

// ==================== TABLE / WAITER PANEL ====================

function renderTablePanel(){ if(!requireAuth('table')) return; app.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h3>🍽️ Table ${currentUser.tableNo}</h3><button class="btn btn-secondary" onclick="logout()">Logout</button></div><div class="card"><h4>Menu</h4><div id="menuForTable"></div></div><div class="card"><button class="btn btn-primary" onclick="openOrderModal()">Place Order</button><button class="btn btn-secondary" onclick="viewTableOrders()">View Orders</button></div><div id="orderModal" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('orderModal')">&times;</span><div class="modal-header">Place Order</div><form id="orderForm"></form></div></div>`; displayMenuForTable(); wireThemeControls(); }

function displayMenuForTable(){ const m = DB.get('menu',[]); let html=`<table><thead><tr><th>Item</th><th>Category</th><th>Price</th></tr></thead><tbody>`; m.forEach(i=> html+=`<tr><td>${i.name}</td><td>${i.category}</td><td>₹${i.price}</td></tr>`); html+=`</tbody></table>`; document.getElementById('menuForTable').innerHTML = html; }

function openOrderModal(){ const m = DB.get('menu',[]); let html=''; m.forEach(i=> html+=`<div class="form-group"><label>${i.name} (₹${i.price})</label><input type="number" min="0" value="0" id="itm_${i.menuID}"></div>`); html += `<div style="display:flex;gap:10px;"><button class="btn btn-primary" type="button" onclick="submitOrderForTable()">Submit</button><button class="btn btn-secondary" onclick="closeModal('orderModal')">Cancel</button></div>`; document.getElementById('orderForm').innerHTML = html; document.getElementById('orderModal').style.display='block'; }

function submitOrderForTable(){ 
    const m = DB.get('menu',[]); 
    let total=0; 
    let items=[]; 
    m.forEach(i=>{ 
        const q = parseInt(document.getElementById(`itm_${i.menuID}`).value,10)||0; 
        if(q>0){ 
            total += q * i.price; 
            items.push(`${i.name} x${q}`); 
        } 
    }); 
    if(total===0){ 
        notify.error('❌ Select at least one item');
        return; 
    } 
    const orders = DB.get('orders',[]); 
    const orderId = uid(orders,'orderID');
    orders.push({ orderID: orderId, tableNo: currentUser.tableNo, time: now(), status: 'Pending', total, items }); 
    DB.set('orders', orders); 
    notify.success(`✅ Order #${orderId} placed successfully!`);
    setTimeout(() => closeModal('orderModal'), 300); 
}

function viewTableOrders(){ const orders = DB.get('orders',[]).filter(o=>o.tableNo===currentUser.tableNo); if(orders.length===0) return alert('No orders'); let info='Your Orders:\n\n'; orders.forEach(o=> info += `#${o.orderID} - ${o.items.join(', ')} - ₹${o.total} - ${o.status}\n`); alert(info); }

// ==================== CHEF PANEL ====================

function renderChefPanel(){ if(!requireAuth('chef')) return; app.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h3>👨‍🍳 Chef - Orders</h3><button class="btn btn-secondary" onclick="logout()">Logout</button></div><div id="chefOrdersArea" class="card"></div><div id="statusModal" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('statusModal')">&times;</span><div class="modal-header">Update Status</div><form id="statusForm"><select id="newStatus"><option>Cooking</option><option>Ready</option><option>Delivered</option></select><button class="btn btn-primary" type="submit">Update</button></form></div></div>`; viewChefOrders(); document.getElementById('statusForm').addEventListener('submit', function(e){ e.preventDefault(); const orders = DB.get('orders',[]); const id = parseInt(this.dataset.orderId,10); const o = orders.find(x=>x.orderID===id); if(o){ o.status = document.getElementById('newStatus').value; DB.set('orders', orders); closeModal('statusModal'); viewChefOrders(); } }); wireThemeControls(); }

function viewChefOrders(){ const orders = DB.get('orders',[]).filter(o=>o.status!=='Paid'); let html=`<table><thead><tr><th>ID</th><th>Table</th><th>Items</th><th>Status</th><th>Action</th></tr></thead><tbody>`; orders.forEach(o=> html+=`<tr><td>#${o.orderID}</td><td>${o.tableNo}</td><td>${o.items.join(', ')}</td><td>${o.status}</td><td><button class="btn btn-primary" onclick="openStatus(${o.orderID})">Update</button></td></tr>`); html+=`</tbody></table>`; document.getElementById('chefOrdersArea').innerHTML = html; }

function openStatus(id){ document.getElementById('statusForm').dataset.orderId = id; document.getElementById('statusModal').style.display='block'; }

// ==================== CASHIER PANEL ====================

function renderCashierPanel(){ if(!requireAuth('cashier')) return; app.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center"><h3>💰 Cashier</h3><button class="btn btn-secondary" onclick="logout()">Logout</button></div><div class="card"><button class="btn btn-primary" onclick="viewReadyForBilling()">View Orders</button><div id="billingArea"></div></div><div id="billModal" class="modal"><div class="modal-content"><span class="close" onclick="closeModal('billModal')">&times;</span><div class="modal-header">Process Payment</div><div id="billDetails"></div><form id="payForm"><div class="form-group"><select id="payMethod"><option>Cash</option><option>Card</option><option>Online</option></select></div><div class="form-group"><label>Discount (%)</label><input id="payDiscount" type="number" min="0" max="100" value="0"></div><button class="btn btn-primary" type="submit">Confirm</button></form></div></div>`; document.getElementById('payForm').addEventListener('submit', processPayment); wireThemeControls(); }

function viewReadyForBilling(){ const orders = DB.get('orders',[]).filter(o=>o.status!=='Paid'); const area=document.getElementById('billingArea'); if(orders.length===0){ area.innerHTML='<p>No orders</p>'; return; } let html=`<table><thead><tr><th>ID</th><th>Table</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>`; orders.forEach(o=> html+=`<tr><td>#${o.orderID}</td><td>${o.tableNo}</td><td>₹${o.total}</td><td>${o.status}</td><td><button class="btn btn-primary" onclick="openBill(${o.orderID})">Process</button></td></tr>`); html+=`</tbody></table>`; area.innerHTML = html; }

function openBill(id){ const o = DB.get('orders',[]).find(x=>x.orderID===id); const tax = Math.round(o.total * 0.05); document.getElementById('billDetails').innerHTML = `<div style="border:1px solid #ddd;padding:12px;border-radius:6px;margin-bottom:12px;"><p><strong>Order #${id}</strong></p><p>Table: ${o.tableNo}</p><p>Items: ${o.items.join(', ')}</p><hr><p>Subtotal: ₹${o.total}</p><p>Tax (5%): ₹${tax}</p><p><strong>Total: ₹${o.total + tax}</strong></p></div>`; document.getElementById('payForm').dataset.orderId = id; document.getElementById('billModal').style.display='block'; }

function processPayment(e){ 
    e.preventDefault(); 
    const id = parseInt(document.getElementById('payForm').dataset.orderId,10); 
    const discount = parseInt(document.getElementById('payDiscount').value,10)||0; 
    const orders = DB.get('orders',[]); 
    const o = orders.find(x=>x.orderID===id); 
    if(!o) {
        notify.error('❌ Order not found');
        return;
    }
    const payMethod = document.getElementById('payMethod').value;
    const final = Math.round(o.total * (1 - discount/100) + Math.round(o.total*0.05)); 
    o.status = 'Paid'; 
    DB.set('orders', orders); 
    notify.success(`✅ Payment of ₹${final} received via ${payMethod}!`);
    setTimeout(() => {
        closeModal('billModal');
        viewReadyForBilling();
    }, 300);
}

// Boot the SPA
boot();
