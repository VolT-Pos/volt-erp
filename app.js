// VolT ERP - Main Application Logic

// ===== DATA STORE =====
const DB = {
  products: [
    { id: 1, name: 'لاب توب Dell', barcode: '001', category: 'إلكترونيات', buyPrice: 8500, sellPrice: 11200, qty: 24, unit: 'قطعة', emoji: '💻' },
    { id: 2, name: 'ماوس لاسلكي', barcode: '002', category: 'إلكترونيات', buyPrice: 180, sellPrice: 290, qty: 87, unit: 'قطعة', emoji: '🖱️' },
    { id: 3, name: 'شاشة Samsung 24"', barcode: '003', category: 'إلكترونيات', buyPrice: 2200, sellPrice: 3100, qty: 15, unit: 'قطعة', emoji: '🖥️' },
    { id: 4, name: 'كيبورد ميكانيكي', barcode: '004', category: 'إلكترونيات', buyPrice: 650, sellPrice: 950, qty: 42, unit: 'قطعة', emoji: '⌨️' },
    { id: 5, name: 'سماعات Sony', barcode: '005', category: 'صوتيات', buyPrice: 1200, sellPrice: 1800, qty: 31, unit: 'قطعة', emoji: '🎧' },
    { id: 6, name: 'شاحن USB-C', barcode: '006', category: 'إكسسوار', buyPrice: 120, sellPrice: 200, qty: 3, unit: 'قطعة', emoji: '🔌' },
    { id: 7, name: 'كاميرا Webcam', barcode: '007', category: 'إلكترونيات', buyPrice: 450, sellPrice: 680, qty: 19, unit: 'قطعة', emoji: '📷' },
    { id: 8, name: 'فلاشة 64GB', barcode: '008', category: 'تخزين', buyPrice: 85, sellPrice: 150, qty: 120, unit: 'قطعة', emoji: '💾' },
    { id: 9, name: 'هارد خارجي 1TB', barcode: '009', category: 'تخزين', buyPrice: 580, sellPrice: 850, qty: 28, unit: 'قطعة', emoji: '📦' },
    { id: 10, name: 'راوتر TP-Link', barcode: '010', category: 'شبكات', buyPrice: 320, sellPrice: 500, qty: 22, unit: 'قطعة', emoji: '📡' },
    { id: 11, name: 'طابعة HP', barcode: '011', category: 'مكتب', buyPrice: 1100, sellPrice: 1600, qty: 8, unit: 'قطعة', emoji: '🖨️' },
    { id: 12, name: 'حبر طابعة', barcode: '012', category: 'مكتب', buyPrice: 55, sellPrice: 90, qty: 200, unit: 'علبة', emoji: '🖊️' },
  ],
  customers: [
    { id: 1, name: 'أحمد محمد', phone: '01012345678', address: 'القاهرة', balance: -500, points: 250 },
    { id: 2, name: 'شركة التقنية', phone: '01098765432', address: 'الإسكندرية', balance: 1200, points: 1800 },
    { id: 3, name: 'سارة أحمد', phone: '01123456789', address: 'الجيزة', balance: 0, points: 420 },
    { id: 4, name: 'مطعم البيت', phone: '01234567890', address: 'المنصورة', balance: -2300, points: 550 },
    { id: 5, name: 'مستشفى النور', phone: '01345678901', address: 'القاهرة', balance: 5800, points: 3200 },
  ],
  sales: [
    { id: 'INV-1042', customer: 'أحمد محمد', total: 11490, items: 3, payment: 'كاش', date: '2025-05-13', status: 'مكتمل' },
    { id: 'INV-1041', customer: 'شركة التقنية', total: 28600, items: 8, payment: 'آجل', date: '2025-05-13', status: 'مكتمل' },
    { id: 'INV-1040', customer: 'عميل عام', total: 440, items: 2, payment: 'كاش', date: '2025-05-12', status: 'مكتمل' },
    { id: 'INV-1039', customer: 'سارة أحمد', total: 1800, items: 1, payment: 'فيزا', date: '2025-05-12', status: 'مكتمل' },
    { id: 'INV-1038', customer: 'مطعم البيت', total: 6400, items: 4, payment: 'آجل', date: '2025-05-11', status: 'مرتجع' },
    { id: 'INV-1037', customer: 'مستشفى النور', total: 15200, items: 6, payment: 'تحويل', date: '2025-05-11', status: 'مكتمل' },
  ],
  expenses: [
    { id: 1, title: 'إيجار المحل', amount: 3500, category: 'إيجار', date: '2025-05-01' },
    { id: 2, title: 'كهرباء وميه', amount: 420, category: 'مرافق', date: '2025-05-05' },
    { id: 3, title: 'رواتب موظفين', amount: 12000, category: 'رواتب', date: '2025-05-10' },
    { id: 4, title: 'صيانة', amount: 350, category: 'صيانة', date: '2025-05-08' },
  ],
  employees: [
    { id: 1, name: 'محمد علي', role: 'كاشير', salary: 3500, status: 'حاضر', phone: '01011111111' },
    { id: 2, name: 'نور الدين', role: 'مدير', salary: 6000, status: 'حاضر', phone: '01022222222' },
    { id: 3, name: 'هدى سعيد', role: 'محاسب', salary: 4500, status: 'إجازة', phone: '01033333333' },
    { id: 4, name: 'كريم أحمد', role: 'مخزن', salary: 3000, status: 'حاضر', phone: '01044444444' },
  ],
  cart: [],
};

// ===== NAVIGATION =====
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  
  document.querySelectorAll(`[data-page="${pageId}"]`).forEach(n => n.classList.add('active'));
  
  // Render page content
  if (pageId === 'dashboard') renderDashboard();
  else if (pageId === 'products') renderProducts();
  else if (pageId === 'sales') renderSales();
  else if (pageId === 'customers') renderCustomers();
  else if (pageId === 'pos') renderPOS();
  else if (pageId === 'expenses') renderExpenses();
  else if (pageId === 'employees') renderEmployees();
  else if (pageId === 'reports') renderReports();
}

// ===== DASHBOARD =====
function renderDashboard() {
  const totalSales = DB.sales.filter(s => s.status === 'مكتمل').reduce((a, s) => a + s.total, 0);
  const todaySales = DB.sales.filter(s => s.date === '2025-05-13' && s.status === 'مكتمل').reduce((a, s) => a + s.total, 0);
  const lowStock = DB.products.filter(p => p.qty < 10).length;
  const totalExpenses = DB.expenses.reduce((a, e) => a + e.amount, 0);

  document.getElementById('stat-sales').textContent = 'ج.م ' + todaySales.toLocaleString('ar-EG');
  document.getElementById('stat-invoices').textContent = DB.sales.filter(s => s.date === '2025-05-13').length;
  document.getElementById('stat-profit').textContent = 'ج.م ' + Math.round((todaySales - totalExpenses * 0.3)).toLocaleString('ar-EG');
  document.getElementById('stat-lowstock').textContent = lowStock + ' منتج';

  // Chart bars
  const sales = [42, 65, 38, 78, 55, 90, 48, 72, 61, 83, 55, 40];
  const chartEl = document.getElementById('dashboard-chart');
  if (chartEl) {
    const max = Math.max(...sales);
    chartEl.innerHTML = sales.map((v, i) => `
      <div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px">
        <div class="chart-bar ${i % 3 === 0 ? 'accent-2' : ''}" style="height:${(v/max)*150}px" title="${v}k ج.م"></div>
        <span style="font-size:10px;color:var(--text-muted)">${['ين','فب','مر','أب','مي','يو','يل','أغ','سب','أك','نو','دي'][i]}</span>
      </div>
    `).join('');
  }

  // Recent sales
  const tableBody = document.getElementById('recent-sales-body');
  if (tableBody) {
    tableBody.innerHTML = DB.sales.slice(0, 5).map(s => `
      <tr>
        <td class="font-mono text-accent">${s.id}</td>
        <td style="color:var(--text-primary)">${s.customer}</td>
        <td class="font-mono">${s.total.toLocaleString('ar-EG')} ج.م</td>
        <td><span class="badge badge-blue">${s.payment}</span></td>
        <td><span class="badge ${s.status === 'مكتمل' ? 'badge-success' : 'badge-danger'}">${s.status}</span></td>
      </tr>
    `).join('');
  }

  // Alerts
  const alerts = DB.products.filter(p => p.qty < 10);
  const alertsEl = document.getElementById('stock-alerts');
  if (alertsEl) {
    alertsEl.innerHTML = alerts.map(p => `
      <div class="alert alert-${p.qty < 5 ? 'danger' : 'warning'}">
        <span>${p.qty < 5 ? '🔴' : '🟡'}</span>
        <div>
          <div style="font-weight:700">${p.name}</div>
          <div style="font-size:12px;opacity:0.8">متبقي ${p.qty} قطعة فقط</div>
        </div>
      </div>
    `).join('') || '<div class="text-muted text-sm">لا توجد تنبيهات</div>';
  }
}

// ===== PRODUCTS =====
let productSearch = '';
let productCategory = '';

function renderProducts() {
  const cats = [...new Set(DB.products.map(p => p.category))];
  const catFilter = document.getElementById('product-cat-filter');
  if (catFilter && catFilter.options.length <= 1) {
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      catFilter.appendChild(opt);
    });
  }

  let filtered = DB.products.filter(p => {
    const matchSearch = p.name.includes(productSearch) || p.barcode.includes(productSearch);
    const matchCat = !productCategory || p.category === productCategory;
    return matchSearch && matchCat;
  });

  const tbody = document.getElementById('products-tbody');
  if (!tbody) return;
  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:20px">${p.emoji}</span>
          <div>
            <div style="color:var(--text-primary);font-weight:600">${p.name}</div>
            <div style="font-size:11px;color:var(--text-muted)">${p.barcode}</div>
          </div>
        </div>
      </td>
      <td><span class="badge badge-blue">${p.category}</span></td>
      <td class="font-mono">${p.buyPrice.toLocaleString('ar-EG')}</td>
      <td class="font-mono text-accent">${p.sellPrice.toLocaleString('ar-EG')}</td>
      <td>
        <span class="font-mono ${p.qty < 5 ? 'text-danger' : p.qty < 15 ? 'text-warning' : 'text-success'}">${p.qty}</span>
      </td>
      <td>${p.unit}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px" onclick="editProduct(${p.id})">تعديل</button>
          <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px;color:var(--danger)" onclick="deleteProduct(${p.id})">حذف</button>
        </div>
      </td>
    </tr>
  `).join('');

  document.getElementById('product-count').textContent = filtered.length + ' منتج';
}

function editProduct(id) { showToast('✏️ فتح نموذج التعديل...'); }
function deleteProduct(id) {
  if (confirm('هل تريد حذف المنتج؟')) {
    DB.products = DB.products.filter(p => p.id !== id);
    renderProducts();
    showToast('🗑️ تم حذف المنتج');
  }
}

// ===== SALES =====
function renderSales() {
  const tbody = document.getElementById('sales-tbody');
  if (!tbody) return;
  tbody.innerHTML = DB.sales.map(s => `
    <tr>
      <td class="font-mono text-accent">${s.id}</td>
      <td style="color:var(--text-primary)">${s.customer}</td>
      <td>${s.date}</td>
      <td class="font-mono">${s.total.toLocaleString('ar-EG')} ج.م</td>
      <td>${s.items} أصناف</td>
      <td><span class="badge badge-blue">${s.payment}</span></td>
      <td><span class="badge ${s.status === 'مكتمل' ? 'badge-success' : 'badge-danger'}">${s.status}</span></td>
      <td>
        <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px" onclick="printInvoice('${s.id}')">طباعة</button>
      </td>
    </tr>
  `).join('');

  const total = DB.sales.filter(s => s.status === 'مكتمل').reduce((a, s) => a + s.total, 0);
  const el = document.getElementById('sales-total');
  if (el) el.textContent = 'إجمالي: ج.م ' + total.toLocaleString('ar-EG');
}

function printInvoice(id) { showToast('🖨️ جاري طباعة الفاتورة ' + id); }

// ===== CUSTOMERS =====
function renderCustomers() {
  const tbody = document.getElementById('customers-tbody');
  if (!tbody) return;
  tbody.innerHTML = DB.customers.map(c => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px">
          <div style="width:34px;height:34px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">${c.name[0]}</div>
          <div>
            <div style="color:var(--text-primary);font-weight:600">${c.name}</div>
            <div style="font-size:11px;color:var(--text-muted)">${c.phone}</div>
          </div>
        </div>
      </td>
      <td>${c.address}</td>
      <td class="font-mono ${c.balance < 0 ? 'text-danger' : c.balance > 0 ? 'text-success' : ''}">
        ${c.balance < 0 ? '-' : ''}${Math.abs(c.balance).toLocaleString('ar-EG')} ج.م
      </td>
      <td><span class="badge badge-purple">⭐ ${c.points.toLocaleString('ar-EG')}</span></td>
      <td>
        <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px">كشف حساب</button>
      </td>
    </tr>
  `).join('');
}

// ===== POS =====
let cart = [];
let posSearch = '';

function renderPOS() {
  renderPOSProducts();
  renderCart();
}

function renderPOSProducts() {
  const grid = document.getElementById('pos-products');
  if (!grid) return;
  const filtered = DB.products.filter(p =>
    p.name.includes(posSearch) || p.barcode.includes(posSearch)
  );
  grid.innerHTML = filtered.map(p => `
    <div class="product-tile" onclick="addToCart(${p.id})">
      <div class="product-tile-emoji">${p.emoji}</div>
      <div class="product-tile-name">${p.name}</div>
      <div class="product-tile-price">${p.sellPrice.toLocaleString('ar-EG')} ج.م</div>
      ${p.qty < 5 ? '<div style="font-size:10px;color:var(--danger);margin-top:4px">⚠️ مخزون منخفض</div>' : ''}
    </div>
  `).join('');
}

function addToCart(productId) {
  const product = DB.products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  showToast(`✅ تمت إضافة ${product.name}`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const taxEl = document.getElementById('cart-tax');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div style="text-align:center;padding:40px 20px;color:var(--text-muted)">
      <div style="font-size:36px;margin-bottom:12px">🛒</div>
      <div>السلة فارغة</div>
      <div style="font-size:12px;margin-top:4px">اضغط على منتج لإضافته</div>
    </div>`;
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <span style="font-size:20px">${item.emoji}</span>
        <div class="cart-item-name">
          ${item.name}
          <div style="font-size:11px;color:var(--text-muted)">${item.sellPrice.toLocaleString('ar-EG')} × ${item.qty}</div>
        </div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span class="cart-qty">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <div class="cart-item-price">${(item.sellPrice * item.qty).toLocaleString('ar-EG')}</div>
        <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:var(--danger);cursor:pointer;font-size:16px">×</button>
      </div>
    `).join('');
  }

  const subtotal = cart.reduce((a, i) => a + i.sellPrice * i.qty, 0);
  const tax = Math.round(subtotal * 0.14);
  const total = subtotal + tax;

  if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString('ar-EG') + ' ج.م';
  if (taxEl) taxEl.textContent = tax.toLocaleString('ar-EG') + ' ج.م';
  if (totalEl) totalEl.textContent = total.toLocaleString('ar-EG') + ' ج.م';
  if (countEl) countEl.textContent = cart.reduce((a, i) => a + i.qty, 0);
}

function completeSale(method) {
  if (cart.length === 0) { showToast('⚠️ السلة فارغة'); return; }
  const subtotal = cart.reduce((a, i) => a + i.sellPrice * i.qty, 0);
  const total = subtotal + Math.round(subtotal * 0.14);
  const newInvoice = {
    id: 'INV-' + (1043 + DB.sales.length),
    customer: 'عميل عام',
    total,
    items: cart.reduce((a, i) => a + i.qty, 0),
    payment: method,
    date: '2025-05-13',
    status: 'مكتمل'
  };
  DB.sales.unshift(newInvoice);
  cart = [];
  renderCart();
  showToast(`✅ تم إتمام البيع - ${newInvoice.id} - إجمالي: ${total.toLocaleString('ar-EG')} ج.م`);
}

// ===== EXPENSES =====
function renderExpenses() {
  const tbody = document.getElementById('expenses-tbody');
  if (!tbody) return;
  tbody.innerHTML = DB.expenses.map(e => `
    <tr>
      <td style="color:var(--text-primary);font-weight:600">${e.title}</td>
      <td><span class="badge badge-purple">${e.category}</span></td>
      <td class="font-mono text-danger">${e.amount.toLocaleString('ar-EG')} ج.م</td>
      <td>${e.date}</td>
      <td>
        <button class="btn btn-ghost" style="padding:6px 12px;font-size:12px;color:var(--danger)">حذف</button>
      </td>
    </tr>
  `).join('');

  const total = DB.expenses.reduce((a, e) => a + e.amount, 0);
  const el = document.getElementById('expenses-total');
  if (el) el.textContent = 'الإجمالي: ج.م ' + total.toLocaleString('ar-EG');
}

// ===== EMPLOYEES =====
function renderEmployees() {
  const grid = document.getElementById('employees-grid');
  if (!grid) return;
  grid.innerHTML = DB.employees.map(e => `
    <div class="card">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">
        <div style="width:48px;height:48px;border-radius:50%;background:var(--accent);display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700">${e.name[0]}</div>
        <div>
          <div style="font-weight:700;font-size:15px;color:var(--text-primary)">${e.name}</div>
          <div style="font-size:12px;color:var(--text-muted)">${e.role}</div>
        </div>
        <span class="badge ${e.status === 'حاضر' ? 'badge-success' : 'badge-warning'}" style="margin-right:auto">${e.status}</span>
      </div>
      <div class="glow-line" style="margin:12px 0"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <div>
          <div class="text-xs text-muted">الراتب الشهري</div>
          <div class="font-mono text-success" style="font-size:14px;margin-top:4px">${e.salary.toLocaleString('ar-EG')} ج.م</div>
        </div>
        <div>
          <div class="text-xs text-muted">رقم الهاتف</div>
          <div class="font-mono" style="font-size:13px;margin-top:4px">${e.phone}</div>
        </div>
      </div>
      <button class="btn btn-ghost w-full mt-16" style="font-size:13px" onclick="showToast('📋 فتح ملف ${e.name}')">عرض الملف الكامل</button>
    </div>
  `).join('');
}

// ===== REPORTS =====
function renderReports() {
  const totalSales = DB.sales.filter(s => s.status === 'مكتمل').reduce((a, s) => a + s.total, 0);
  const totalExpenses = DB.expenses.reduce((a, e) => a + e.amount, 0);
  const profit = totalSales - totalExpenses;

  const els = {
    'rep-total-sales': 'ج.م ' + totalSales.toLocaleString('ar-EG'),
    'rep-expenses': 'ج.م ' + totalExpenses.toLocaleString('ar-EG'),
    'rep-profit': 'ج.م ' + profit.toLocaleString('ar-EG'),
    'rep-invoices': DB.sales.length + ' فاتورة',
  };
  Object.entries(els).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

// ===== LOGIN =====
function login() {
  const user = document.getElementById('login-user').value;
  const pass = document.getElementById('login-pass').value;
  if (!user || !pass) { showToast('⚠️ أدخل بيانات الدخول'); return; }
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('app').style.display = 'grid';
  navigate('dashboard');
  showToast('👋 مرحباً بك في VolT ERP');
}

// ===== TOAST =====
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// ===== ADD PRODUCT MODAL =====
function showAddProduct() {
  showToast('➕ فتح نموذج إضافة منتج جديد');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Login enter key
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && document.getElementById('login-page').style.display !== 'none') {
      login();
    }
  });
});
