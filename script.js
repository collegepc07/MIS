// ==================== AUTHENTICATION ====================

// Demo User Database (In real system, this would be on server)
const demoUsers = {
    admin: { password: "admin123", role: "admin", name: "Admin User" },
    manager: { password: "mgr123", role: "manager", name: "Manager User" },
    chef: { password: "chef123", role: "chef", name: "Chef User" },
    cashier: { password: "cash123", role: "cashier", name: "Cashier User" }
};

// Sample Data
let staff = [
    { staffID: 1, name: "John Manager", role: "manager", salaryPerDay: 500, username: "manager" },
    { staffID: 2, name: "Mike Chef", role: "chef", salaryPerDay: 400, username: "chef" },
    { staffID: 3, name: "Sarah Cashier", role: "cashier", salaryPerDay: 350, username: "cashier" }
];

let tables = [
    { tableNo: 1, capacity: 4, status: "free" },
    { tableNo: 2, capacity: 4, status: "occupied" },
    { tableNo: 3, capacity: 6, status: "free" },
    { tableNo: 4, capacity: 2, status: "occupied" }
];

let menuItems = [
    { menuID: 1, name: "Biryani", price: 250, category: "Main Course" },
    { menuID: 2, name: "Butter Chicken", price: 300, category: "Main Course" },
    { menuID: 3, name: "Dal Makhani", price: 200, category: "Main Course" },
    { menuID: 4, name: "Coke", price: 50, category: "Beverages" },
    { menuID: 5, name: "Mango Lassi", price: 80, category: "Beverages" },
    { menuID: 6, name: "Gulab Jamun", price: 120, category: "Desserts" }
];

let orders = [
    { orderID: 1, tableNo: 2, time: "2024-12-03 12:30", status: "Cooking", total: 550 },
    { orderID: 2, tableNo: 4, time: "2024-12-03 12:45", status: "Ready", total: 400 }
];

let attendance = [
    { attendanceID: 1, staffID: 1, date: "2024-12-03", status: "Present" },
    { attendanceID: 2, staffID: 2, date: "2024-12-03", status: "Present" },
    { attendanceID: 3, staffID: 3, date: "2024-12-03", status: "Absent" }
];

let currentUser = null;

// Update login form based on role
function updateLoginForm() {
    const role = document.getElementById("role").value;
    const tableDiv = document.getElementById("tableNumberDiv");
    const usernameDiv = document.getElementById("usernameDiv");
    const passwordDiv = document.getElementById("passwordDiv");

    if (role === "table") {
        tableDiv.style.display = "block";
        usernameDiv.style.display = "none";
        passwordDiv.style.display = "none";
    } else {
        tableDiv.style.display = "none";
        usernameDiv.style.display = "block";
        passwordDiv.style.display = "block";
    }
}

// Handle Login
document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    
    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const tableNo = document.getElementById("tableNumber").value;

    if (role === "table") {
        if (!tableNo) {
            alert("Please enter table number");
            return;
        }
        currentUser = { role: "table", tableNo: tableNo, name: `Table ${tableNo}` };
    } else {
        if (!username || !password) {
            alert("Please enter username and password");
            return;
        }
        
        if (demoUsers[username] && demoUsers[username].password === password) {
            currentUser = {
                username: username,
                role: demoUsers[username].role,
                name: demoUsers[username].name
            };
        } else {
            alert("Invalid credentials");
            return;
        }
    }

    // Redirect to dashboard
    loadDashboard();
});

// ==================== DASHBOARD ====================

function loadDashboard() {
    document.body.innerHTML = `
        <div class="dashboard-container">
            <div class="dashboard-header">
                <h2>Welcome, ${currentUser.name} (${currentUser.role.toUpperCase()})</h2>
                <button class="btn-logout" onclick="logout()">Logout</button>
            </div>
            <div id="dashboardContent"></div>
        </div>
    `;

    const role = currentUser.role;
    const dashboardContent = document.getElementById("dashboardContent");

    if (role === "admin") {
        loadAdminDashboard();
    } else if (role === "manager") {
        loadManagerDashboard();
    } else if (role === "table") {
        loadTableDashboard();
    } else if (role === "chef") {
        loadChefDashboard();
    } else if (role === "cashier") {
        loadCashierDashboard();
    }
}

function logout() {
    currentUser = null;
    location.reload();
}

// ==================== ADMIN DASHBOARD ====================

function loadAdminDashboard() {
    const content = document.getElementById("dashboardContent");
    content.innerHTML = `
        <div class="grid-container">
            <div class="card">
                <h3>👨‍💼 Staff Management</h3>
                <div class="card-buttons">
                    <button class="btn btn-primary" onclick="showAddStaffModal()">Add Staff</button>
                    <button class="btn btn-secondary" onclick="showStaffList()">View Staff</button>
                </div>
                <div id="staffListDiv"></div>
            </div>

            <div class="card">
                <h3>🍽️ Table Management</h3>
                <div class="card-buttons">
                    <button class="btn btn-primary" onclick="showAddTableModal()">Add Table</button>
                    <button class="btn btn-secondary" onclick="showTableList()">View Tables</button>
                </div>
                <div id="tableListDiv"></div>
            </div>

            <div class="card">
                <h3>📄 Menu Management</h3>
                <div class="card-buttons">
                    <button class="btn btn-primary" onclick="showAddMenuModal()">Add Item</button>
                    <button class="btn btn-secondary" onclick="showMenuList()">View Menu</button>
                </div>
                <div id="menuListDiv"></div>
            </div>

            <div class="card">
                <h3>📊 Reports</h3>
                <div class="card-buttons">
                    <button class="btn btn-success" onclick="generateSalesReport()">Sales Report</button>
                    <button class="btn btn-success" onclick="generateSalaryReport()">Salary Report</button>
                </div>
            </div>
        </div>

        <!-- Staff Modal -->
        <div id="staffModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('staffModal')">&times;</span>
                <div class="modal-header">Add New Staff</div>
                <form onsubmit="addStaff(event)">
                    <div class="form-group">
                        <label>Name:</label>
                        <input type="text" id="staffName" required>
                    </div>
                    <div class="form-group">
                        <label>Role:</label>
                        <select id="staffRole" required>
                            <option value="manager">Manager</option>
                            <option value="chef">Chef</option>
                            <option value="cashier">Cashier</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Salary/Day:</label>
                        <input type="number" id="staffSalary" required>
                    </div>
                    <div class="form-group">
                        <label>Username:</label>
                        <input type="text" id="staffUsername" required>
                    </div>
                    <div class="form-group">
                        <label>Password:</label>
                        <input type="password" id="staffPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Staff</button>
                </form>
            </div>
        </div>

        <!-- Table Modal -->
        <div id="tableModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('tableModal')">&times;</span>
                <div class="modal-header">Add New Table</div>
                <form onsubmit="addTable(event)">
                    <div class="form-group">
                        <label>Table Number:</label>
                        <input type="number" id="tableNo" required>
                    </div>
                    <div class="form-group">
                        <label>Capacity:</label>
                        <input type="number" id="tableCapacity" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Table</button>
                </form>
            </div>
        </div>

        <!-- Menu Modal -->
        <div id="menuModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('menuModal')">&times;</span>
                <div class="modal-header">Add Menu Item</div>
                <form onsubmit="addMenuItem(event)">
                    <div class="form-group">
                        <label>Item Name:</label>
                        <input type="text" id="menuName" required>
                    </div>
                    <div class="form-group">
                        <label>Category:</label>
                        <select id="menuCategory" required>
                            <option value="Main Course">Main Course</option>
                            <option value="Appetizer">Appetizer</option>
                            <option value="Beverages">Beverages</option>
                            <option value="Desserts">Desserts</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Price:</label>
                        <input type="number" id="menuPrice" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Item</button>
                </form>
            </div>
        </div>
    `;
}

function showAddStaffModal() {
    document.getElementById("staffModal").style.display = "block";
}

function showAddTableModal() {
    document.getElementById("tableModal").style.display = "block";
}

function showAddMenuModal() {
    document.getElementById("menuModal").style.display = "block";
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

function showStaffList() {
    const div = document.getElementById("staffListDiv");
    let html = `<table><thead><tr><th>ID</th><th>Name</th><th>Role</th><th>Salary/Day</th><th>Action</th></tr></thead><tbody>`;
    
    staff.forEach(s => {
        html += `<tr>
            <td>${s.staffID}</td>
            <td>${s.name}</td>
            <td>${s.role}</td>
            <td>₹${s.salaryPerDay}</td>
            <td><button class="btn btn-danger" onclick="deleteStaff(${s.staffID})">Delete</button></td>
        </tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function showTableList() {
    const div = document.getElementById("tableListDiv");
    let html = `<table><thead><tr><th>Table No</th><th>Capacity</th><th>Status</th><th>Action</th></tr></thead><tbody>`;
    
    tables.forEach(t => {
        html += `<tr>
            <td>${t.tableNo}</td>
            <td>${t.capacity}</td>
            <td>${t.status}</td>
            <td><button class="btn btn-danger" onclick="deleteTable(${t.tableNo})">Delete</button></td>
        </tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function showMenuList() {
    const div = document.getElementById("menuListDiv");
    let html = `<table><thead><tr><th>ID</th><th>Item Name</th><th>Category</th><th>Price</th><th>Action</th></tr></thead><tbody>`;
    
    menuItems.forEach(m => {
        html += `<tr>
            <td>${m.menuID}</td>
            <td>${m.name}</td>
            <td>${m.category}</td>
            <td>₹${m.price}</td>
            <td><button class="btn btn-danger" onclick="deleteMenuItem(${m.menuID})">Delete</button></td>
        </tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function addStaff(event) {
    event.preventDefault();
    const newStaff = {
        staffID: staff.length + 1,
        name: document.getElementById("staffName").value,
        role: document.getElementById("staffRole").value,
        salaryPerDay: parseInt(document.getElementById("staffSalary").value),
        username: document.getElementById("staffUsername").value
    };
    staff.push(newStaff);
    alert("Staff added successfully!");
    closeModal("staffModal");
    showStaffList();
}

function addTable(event) {
    event.preventDefault();
    const newTable = {
        tableNo: parseInt(document.getElementById("tableNo").value),
        capacity: parseInt(document.getElementById("tableCapacity").value),
        status: "free"
    };
    tables.push(newTable);
    alert("Table added successfully!");
    closeModal("tableModal");
    showTableList();
}

function addMenuItem(event) {
    event.preventDefault();
    const newItem = {
        menuID: menuItems.length + 1,
        name: document.getElementById("menuName").value,
        category: document.getElementById("menuCategory").value,
        price: parseInt(document.getElementById("menuPrice").value)
    };
    menuItems.push(newItem);
    alert("Menu item added successfully!");
    closeModal("menuModal");
    showMenuList();
}

function deleteStaff(id) {
    staff = staff.filter(s => s.staffID !== id);
    showStaffList();
}

function deleteTable(tableNo) {
    tables = tables.filter(t => t.tableNo !== tableNo);
    showTableList();
}

function deleteMenuItem(id) {
    menuItems = menuItems.filter(m => m.menuID !== id);
    showMenuList();
}

function generateSalesReport() {
    let totalSales = 0;
    orders.forEach(o => totalSales += o.total);
    alert(`📊 SALES REPORT\n\nTotal Orders: ${orders.length}\nTotal Sales: ₹${totalSales}\n\nDate: ${new Date().toLocaleDateString()}`);
}

function generateSalaryReport() {
    let totalSalary = 0;
    staff.forEach(s => totalSalary += s.salaryPerDay);
    alert(`💰 SALARY REPORT\n\nTotal Staff: ${staff.length}\nDaily Salary Cost: ₹${totalSalary}\nMonthly Cost (approx): ₹${totalSalary * 30}\n\nDate: ${new Date().toLocaleDateString()}`);
}

// ==================== MANAGER DASHBOARD ====================

function loadManagerDashboard() {
    const content = document.getElementById("dashboardContent");
    content.innerHTML = `
        <div class="grid-container">
            <div class="card">
                <h3>🕒 Attendance Management</h3>
                <div class="card-buttons">
                    <button class="btn btn-primary" onclick="markAttendance()">Mark Attendance</button>
                    <button class="btn btn-secondary" onclick="viewAttendance()">View Attendance</button>
                </div>
                <div id="attendanceDiv"></div>
            </div>

            <div class="card">
                <h3>💰 Salary Calculation</h3>
                <div class="card-buttons">
                    <button class="btn btn-success" onclick="calculateSalaries()">Calculate Monthly Salary</button>
                </div>
            </div>

            <div class="card">
                <h3>👥 Staff Monitoring</h3>
                <div class="card-buttons">
                    <button class="btn btn-secondary" onclick="viewStaffActivity()">View Activity</button>
                </div>
            </div>
        </div>

        <div id="attendanceModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('attendanceModal')">&times;</span>
                <div class="modal-header">Mark Attendance</div>
                <form onsubmit="saveAttendance(event)">
                    <div class="form-group">
                        <label>Staff:</label>
                        <select id="staffSelect" required>
                            ${staff.map(s => `<option value="${s.staffID}">${s.name} (${s.role})</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Date:</label>
                        <input type="date" id="attendDate" required>
                    </div>
                    <div class="form-group">
                        <label>Status:</label>
                        <select id="attendStatus" required>
                            <option value="Present">Present</option>
                            <option value="Absent">Absent</option>
                            <option value="Leave">Leave</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Save</button>
                </form>
            </div>
        </div>
    `;
}

function markAttendance() {
    document.getElementById("attendanceModal").style.display = "block";
}

function viewAttendance() {
    const div = document.getElementById("attendanceDiv");
    let html = `<table><thead><tr><th>Staff Name</th><th>Date</th><th>Status</th></tr></thead><tbody>`;
    
    attendance.forEach(a => {
        const staffMember = staff.find(s => s.staffID === a.staffID);
        html += `<tr><td>${staffMember?.name || 'Unknown'}</td><td>${a.date}</td><td>${a.status}</td></tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function saveAttendance(event) {
    event.preventDefault();
    const newAttendance = {
        attendanceID: attendance.length + 1,
        staffID: parseInt(document.getElementById("staffSelect").value),
        date: document.getElementById("attendDate").value,
        status: document.getElementById("attendStatus").value
    };
    attendance.push(newAttendance);
    alert("Attendance marked successfully!");
    closeModal("attendanceModal");
    viewAttendance();
}

function calculateSalaries() {
    let salaryInfo = "💰 SALARY CALCULATION\n\n";
    staff.forEach(s => {
        const daysPresent = attendance.filter(a => a.staffID === s.staffID && a.status === "Present").length;
        const monthlySalary = s.salaryPerDay * daysPresent;
        salaryInfo += `${s.name} (${s.role}): ₹${monthlySalary} (${daysPresent} days)\n`;
    });
    alert(salaryInfo);
}

function viewStaffActivity() {
    const activity = `👥 STAFF ACTIVITY MONITORING\n\nLast 7 Days:\n\n${staff.map(s => `✓ ${s.name} - Active`).join('\n')}`;
    alert(activity);
}

// ==================== TABLE/WAITER DASHBOARD ====================

function loadTableDashboard() {
    const content = document.getElementById("dashboardContent");
    let orderItems = [];
    
    content.innerHTML = `
        <div class="grid-container">
            <div class="card" style="grid-column: 1 / -1;">
                <h3>🍽️ Table ${currentUser.tableNo} - Menu</h3>
                <div id="menuDiv"></div>
                <div style="margin-top: 20px;">
                    <button class="btn btn-success" onclick="placeOrder()">Place Order</button>
                    <button class="btn btn-secondary" onclick="viewTableOrder()">View Order</button>
                    <button class="btn btn-primary" onclick="requestBill()">Request Bill</button>
                </div>
            </div>
        </div>

        <div id="orderModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('orderModal')">&times;</span>
                <div class="modal-header">Place Order - Table ${currentUser.tableNo}</div>
                <div id="orderForm"></div>
            </div>
        </div>
    `;

    displayMenu();
}

function displayMenu() {
    const div = document.getElementById("menuDiv");
    let html = `<table><thead><tr><th>Item Name</th><th>Category</th><th>Price</th></tr></thead><tbody>`;
    
    menuItems.forEach(m => {
        html += `<tr><td>${m.name}</td><td>${m.category}</td><td>₹${m.price}</td></tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function placeOrder() {
    const formDiv = document.getElementById("orderForm");
    let html = `<form onsubmit="submitOrder(event)">`;
    
    menuItems.forEach(m => {
        html += `
            <div class="form-group">
                <label>${m.name} (₹${m.price})</label>
                <input type="number" id="item_${m.menuID}" min="0" value="0" data-price="${m.price}">
            </div>
        `;
    });
    
    html += `<button type="submit" class="btn btn-primary">Submit Order</button></form>`;
    formDiv.innerHTML = html;
    document.getElementById("orderModal").style.display = "block";
}

function submitOrder(event) {
    event.preventDefault();
    let total = 0;
    let items = [];
    
    menuItems.forEach(m => {
        const qty = parseInt(document.getElementById(`item_${m.menuID}`).value) || 0;
        if (qty > 0) {
            total += qty * m.price;
            items.push(`${m.name} x${qty}`);
        }
    });

    if (total > 0) {
        const newOrder = {
            orderID: orders.length + 1,
            tableNo: currentUser.tableNo,
            time: new Date().toLocaleString(),
            status: "Pending",
            total: total,
            items: items
        };
        orders.push(newOrder);
        alert(`✅ Order Placed!\n\nItems: ${items.join(', ')}\nTotal: ₹${total}`);
        closeModal("orderModal");
    } else {
        alert("Please select at least one item");
    }
}

function viewTableOrder() {
    const tableOrders = orders.filter(o => o.tableNo == currentUser.tableNo);
    if (tableOrders.length === 0) {
        alert("No orders placed yet");
    } else {
        let info = "📦 YOUR ORDERS\n\n";
        tableOrders.forEach(o => {
            info += `Order #${o.orderID}\nItems: ${o.items.join(', ')}\nTotal: ₹${o.total}\nStatus: ${o.status}\n\n`;
        });
        alert(info);
    }
}

function requestBill() {
    const tableOrders = orders.filter(o => o.tableNo == currentUser.tableNo);
    if (tableOrders.length === 0) {
        alert("No orders to bill");
    } else {
        let total = 0;
        tableOrders.forEach(o => total += o.total);
        alert(`📄 BILL REQUEST\n\nTable No: ${currentUser.tableNo}\nTotal Amount: ₹${total}\n\nPlease wait for cashier to process your bill.`);
    }
}

// ==================== CHEF DASHBOARD ====================

function loadChefDashboard() {
    const content = document.getElementById("dashboardContent");
    content.innerHTML = `
        <div class="grid-container">
            <div class="card" style="grid-column: 1 / -1;">
                <h3>👨‍🍳 Pending Orders</h3>
                <div id="pendingOrdersDiv"></div>
            </div>
        </div>

        <div id="statusModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('statusModal')">&times;</span>
                <div class="modal-header">Update Order Status</div>
                <form onsubmit="updateOrderStatus(event)">
                    <div class="form-group">
                        <label>New Status:</label>
                        <select id="newStatus" required>
                            <option value="Cooking">🔥 Cooking</option>
                            <option value="Ready">✅ Ready</option>
                            <option value="Delivered">📦 Delivered</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary">Update</button>
                </form>
            </div>
        </div>
    `;

    viewPendingOrders();
}

function viewPendingOrders() {
    const div = document.getElementById("pendingOrdersDiv");
    const pendingOrders = orders.filter(o => o.status !== "Paid");
    
    let html = `<table><thead><tr><th>Order ID</th><th>Table</th><th>Items</th><th>Status</th><th>Action</th></tr></thead><tbody>`;
    
    pendingOrders.forEach(o => {
        html += `<tr>
            <td>#${o.orderID}</td>
            <td>${o.tableNo}</td>
            <td>${o.items.join(', ')}</td>
            <td>${o.status}</td>
            <td><button class="btn btn-primary" onclick="showStatusModal(${o.orderID})">Update</button></td>
        </tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

let selectedOrderID = null;

function showStatusModal(orderID) {
    selectedOrderID = orderID;
    document.getElementById("statusModal").style.display = "block";
}

function updateOrderStatus(event) {
    event.preventDefault();
    const newStatus = document.getElementById("newStatus").value;
    const order = orders.find(o => o.orderID === selectedOrderID);
    
    if (order) {
        order.status = newStatus;
        alert(`Order #${selectedOrderID} status updated to: ${newStatus}`);
        closeModal("statusModal");
        viewPendingOrders();
    }
}

// ==================== CASHIER DASHBOARD ====================

function loadCashierDashboard() {
    const content = document.getElementById("dashboardContent");
    content.innerHTML = `
        <div class="grid-container">
            <div class="card" style="grid-column: 1 / -1;">
                <h3>💰 Billing & Payment</h3>
                <button class="btn btn-secondary" onclick="viewReadyOrders()">View Orders</button>
                <button class="btn btn-success" onclick="viewDailySales()">Daily Sales</button>
                <div id="readyOrdersDiv"></div>
            </div>
        </div>

        <div id="billModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('billModal')">&times;</span>
                <div class="modal-header">Process Payment</div>
                <div id="billDetails"></div>
                <form onsubmit="processPayment(event)">
                    <div class="form-group">
                        <label>Payment Method:</label>
                        <select id="paymentMethod" required>
                            <option value="Cash">💵 Cash</option>
                            <option value="Card">💳 Card</option>
                            <option value="Online">📱 Online</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Discount (%):</label>
                        <input type="number" id="discount" min="0" max="100" value="0">
                    </div>
                    <button type="submit" class="btn btn-primary">Confirm Payment</button>
                </form>
            </div>
        </div>
    `;
}

let selectedBillOrderID = null;

function viewReadyOrders() {
    const div = document.getElementById("readyOrdersDiv");
    const readyOrders = orders.filter(o => o.status !== "Paid");
    
    let html = `<table><thead><tr><th>Order ID</th><th>Table</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead><tbody>`;
    
    readyOrders.forEach(o => {
        html += `<tr>
            <td>#${o.orderID}</td>
            <td>${o.tableNo}</td>
            <td>₹${o.total}</td>
            <td>${o.status}</td>
            <td><button class="btn btn-primary" onclick="showBillModal(${o.orderID})">Process Bill</button></td>
        </tr>`;
    });
    html += `</tbody></table>`;
    div.innerHTML = html;
}

function showBillModal(orderID) {
    selectedBillOrderID = orderID;
    const order = orders.find(o => o.orderID === orderID);
    const billDetailsDiv = document.getElementById("billDetails");
    
    const subtotal = order.total;
    const tax = Math.round(subtotal * 0.05); // 5% tax
    const total = subtotal + tax;

    billDetailsDiv.innerHTML = `
        <div style="border: 1px solid #ddd; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
            <p><strong>Order #${orderID}</strong></p>
            <p>Table: ${order.tableNo}</p>
            <p>Items: ${order.items.join(', ')}</p>
            <hr>
            <p>Subtotal: ₹${subtotal}</p>
            <p>Tax (5%): ₹${tax}</p>
            <p><strong>Total: ₹${total}</strong></p>
        </div>
    `;

    document.getElementById("billModal").style.display = "block";
}

function processPayment(event) {
    event.preventDefault();
    const paymentMethod = document.getElementById("paymentMethod").value;
    const discount = parseInt(document.getElementById("discount").value) || 0;
    
    const order = orders.find(o => o.orderID === selectedBillOrderID);
    const finalAmount = Math.round(order.total * (1 - discount / 100));
    
    order.status = "Paid";
    alert(`✅ PAYMENT RECEIVED\n\nOrder #${selectedBillOrderID}\nAmount: ₹${finalAmount}\nMethod: ${paymentMethod}\nDiscount: ${discount}%\n\nThank you!`);
    closeModal("billModal");
    viewReadyOrders();
}

function viewDailySales() {
    const paidOrders = orders.filter(o => o.status === "Paid");
    let totalSales = 0;
    paidOrders.forEach(o => totalSales += o.total);
    
    alert(`📊 DAILY SALES REPORT\n\nTotal Transactions: ${paidOrders.length}\nTotal Sales: ₹${totalSales}\nAverage per Order: ₹${Math.round(totalSales / (paidOrders.length || 1))}\n\nDate: ${new Date().toLocaleDateString()}`);
}
