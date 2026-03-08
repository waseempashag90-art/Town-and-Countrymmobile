// State Management
let rentalsData = [
    { id: 1, name: 'Ali Khan', mobile: '923001234567', rent: 25000, water: 1000, electricity: 5000, status: 'Paid' },
    { id: 2, name: 'Sara Ahmed', mobile: '923112233445', rent: 30000, water: 1200, electricity: 8000, status: 'Unpaid' }
];

let salesData = [
    { id: 1, size: '5 Marla', rooms: 3, floors: 2, contact: '923334445555' },
    { id: 2, size: '1 Kanal', rooms: 5, floors: 3, contact: '923445556666' }
];

let plotsData = [
    { id: 1, location: 'New City Phase 2', street: 'Street 4', number: '124', size: '10 Marla', contact: '923223334444' }
];

let dashboardChartInstance = null;

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initMobileMenu();
    initSearch();
    initNotifications();
    renderAllTables();
    updateDashboardStats();

    // Form Submissions
    document.getElementById('rental-form').addEventListener('submit', handleRentalSubmit);
    document.getElementById('sale-form').addEventListener('submit', handleSaleSubmit);
    document.getElementById('plot-form').addEventListener('submit', handlePlotSubmit);
});

// Navigation Logic
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            // Remove active classes
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(sec => sec.classList.remove('active'));

            // Add active class to clicked
            item.classList.add('active');
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            if(targetId === 'dashboard-section') updateDashboardStats();

            // Mobile menu auto-close
            const sidebar = document.querySelector('.sidebar');
            const sidebarOverlay = document.getElementById('sidebar-overlay');
            if(window.innerWidth <= 992 && sidebar && sidebarOverlay) {
                sidebar.classList.remove('active');
                sidebarOverlay.classList.remove('active');
            }
        });
    });
}

// Mobile Menu Logic
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    if(mobileMenuBtn && sidebar && sidebarOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        });

        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
        });
    }
}

// Modal Logic
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    // Clear forms and hidden IDs inside the modal when opening
    const form = document.querySelector(`#${modalId} form`);
    if(form) {
        form.reset();
        const hiddenId = form.querySelector('input[type="hidden"]');
        if(hiddenId) hiddenId.value = '';
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// --- RENDERING TABLES ---

function renderAllTables() {
    renderRentals();
    renderSales();
    renderPlots();
}

function renderRentals() {
    const container = document.getElementById('rentals-grid');
    if(!container) return;
    container.innerHTML = '';

    rentalsData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'record-card';
        const statusClass = item.status === 'Paid' ? 'status-paid' : 'status-unpaid';
        
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${item.name}</div>
                    <div class="card-subtitle"><i class="fa-solid fa-phone"></i> ${item.mobile}</div>
                </div>
                <span class="status-badge ${statusClass}">${item.status}</span>
            </div>
            <div class="card-body">
                <div class="detail-row">
                    <span class="detail-label">Rent:</span>
                    <span class="detail-value">Rs ${item.rent.toLocaleString()}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Water:</span>
                    <span class="detail-value">Rs ${item.water.toLocaleString()}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Electricity:</span>
                    <span class="detail-value">Rs ${item.electricity.toLocaleString()}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-call" onclick="makeCall('${item.mobile}')"><i class="fa-solid fa-phone"></i> Call</button>
                <button class="btn btn-whatsapp" onclick="sendWhatsApp('${item.mobile}', 'RENT')"><i class="fa-brands fa-whatsapp"></i> Notify</button>
                <button class="btn btn-delete" onclick="deleteRecord('rentals', ${item.id})"><i class="fa-solid fa-trash"></i> Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderSales() {
    const container = document.getElementById('sales-grid');
    if(!container) return;
    container.innerHTML = '';

    salesData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'record-card';
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">${item.size} House</div>
                    <div class="card-subtitle"><i class="fa-solid fa-phone"></i> Owner: ${item.contact}</div>
                </div>
            </div>
            <div class="card-body">
                <div class="detail-row">
                    <span class="detail-label">Rooms:</span>
                    <span class="detail-value">${item.rooms}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Floors:</span>
                    <span class="detail-value">${item.floors}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-call" onclick="makeCall('${item.contact}')"><i class="fa-solid fa-phone"></i> Call</button>
                <button class="btn btn-whatsapp" onclick="sendWhatsApp('${item.contact}', 'SALE')"><i class="fa-brands fa-whatsapp"></i> Message</button>
                <button class="btn btn-delete" onclick="deleteRecord('sales', ${item.id})"><i class="fa-solid fa-trash"></i> Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderPlots() {
    const container = document.getElementById('plots-grid');
    if(!container) return;
    container.innerHTML = '';

    plotsData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'record-card';
        card.innerHTML = `
            <div class="card-header">
                <div>
                    <div class="card-title">Plot ${item.number}</div>
                    <div class="card-subtitle"><i class="fa-solid fa-location-dot"></i> ${item.location}, ${item.street}</div>
                </div>
                <span class="status-badge" style="background:rgba(255,193,7,0.2); color:var(--primary-dark)">${item.size}</span>
            </div>
            <div class="card-body">
                <div class="detail-row">
                    <span class="detail-label">Owner Contact:</span>
                    <span class="detail-value"><i class="fa-solid fa-phone"></i> ${item.contact}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn btn-call" onclick="makeCall('${item.contact}')"><i class="fa-solid fa-phone"></i> Call</button>
                <button class="btn btn-whatsapp" onclick="sendWhatsApp('${item.contact}', 'PLOT')"><i class="fa-brands fa-whatsapp"></i> Message</button>
                <button class="btn btn-delete" onclick="deleteRecord('plots', ${item.id})"><i class="fa-solid fa-trash"></i> Delete</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// --- FORM SUBMIT HANDLERS ---

function handleRentalSubmit(e) {
    e.preventDefault();
    const newRecord = {
        id: Date.now(),
        name: document.getElementById('rental-name').value,
        mobile: document.getElementById('rental-mobile').value,
        rent: Number(document.getElementById('rental-rent').value),
        water: Number(document.getElementById('rental-water').value),
        electricity: Number(document.getElementById('rental-electricity').value),
        status: document.getElementById('rental-status').value
    };
    rentalsData.push(newRecord);
    renderRentals();
    updateDashboardStats();
    closeModal('rental-modal');
    logActivity(`Added new tenant: ${newRecord.name}`);
}

function handleSaleSubmit(e) {
    e.preventDefault();
    const newRecord = {
        id: Date.now(),
        size: document.getElementById('sale-size').value,
        rooms: Number(document.getElementById('sale-rooms').value),
        floors: Number(document.getElementById('sale-floors').value),
        contact: document.getElementById('sale-contact').value
    };
    salesData.push(newRecord);
    renderSales();
    updateDashboardStats();
    closeModal('sale-modal');
    logActivity(`Added new house for sale: ${newRecord.size}`);
}

function handlePlotSubmit(e) {
    e.preventDefault();
    const newRecord = {
        id: Date.now(),
        location: document.getElementById('plot-location').value,
        street: document.getElementById('plot-street').value,
        number: document.getElementById('plot-number').value,
        size: document.getElementById('plot-size').value,
        contact: document.getElementById('plot-contact').value
    };
    plotsData.push(newRecord);
    renderPlots();
    updateDashboardStats();
    closeModal('plot-modal');
    logActivity(`Added new plot: ${newRecord.location}, Plot ${newRecord.number}`);
}

// --- DELETE FUNCTIONALITY ---
function deleteRecord(type, id) {
    if(!confirm('Are you sure you want to delete this record?')) return;

    if(type === 'rentals') {
        const item = rentalsData.find(r => r.id === id);
        rentalsData = rentalsData.filter(r => r.id !== id);
        renderRentals();
        logActivity(`Deleted tenant: ${item.name}`);
    } else if(type === 'sales') {
        const item = salesData.find(r => r.id === id);
        salesData = salesData.filter(r => r.id !== id);
        renderSales();
        logActivity(`Deleted house sale record: ${item.size}`);
    } else if(type === 'plots') {
        const item = plotsData.find(r => r.id === id);
        plotsData = plotsData.filter(r => r.id !== id);
        renderPlots();
        logActivity(`Deleted plot record: ${item.location}`);
    }
    updateDashboardStats();
}

// --- DASHBOARD & UTILS ---

function updateDashboardStats() {
    // Totals
    document.getElementById('stat-rentals').innerText = rentalsData.length;
    document.getElementById('stat-houses').innerText = salesData.length;
    document.getElementById('stat-plots').innerText = plotsData.length;

    // Pending Rent Calculation
    const unpaidRentals = rentalsData.filter(r => r.status === 'Unpaid');
    let totalPending = 0;
    unpaidRentals.forEach(r => {
        totalPending += (r.rent + r.water + r.electricity);
    });
    document.getElementById('stat-pending-rent').innerText = `Rs ${totalPending.toLocaleString()}`;

    updateNotificationsDropdown(unpaidRentals);
    renderChart();
}

function renderChart() {
    const ctx = document.getElementById('dashboardChart');
    if(!ctx) return;
    
    const paidRentals = rentalsData.filter(r => r.status === 'Paid').length;
    const unpaidRentals = rentalsData.filter(r => r.status === 'Unpaid').length;
    
    if(dashboardChartInstance) {
        dashboardChartInstance.destroy();
    }
    
    dashboardChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Paid Rentals', 'Unpaid Rentals', 'Houses (Sale)', 'Plots'],
            datasets: [{
                data: [paidRentals, unpaidRentals, salesData.length, plotsData.length],
                backgroundColor: [
                    '#28A745', // Success
                    '#DC3545', // Danger
                    '#FFC107', // Warning/Accent
                    '#6A0DAD'  // Primary
                ],
                borderWidth: 2,
                borderColor: '#FFFFFF'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom' }
            }
        }
    });
}

function updateNotificationsDropdown(unpaidRentals) {
    const list = document.getElementById('notifications-list');
    const badge = document.getElementById('notification-badge');
    
    list.innerHTML = '';
    badge.innerText = unpaidRentals.length;

    if(unpaidRentals.length === 0) {
        list.innerHTML = '<li>No pending payments.</li>';
        return;
    }

    unpaidRentals.forEach(r => {
        const total = r.rent + r.water + r.electricity;
        list.innerHTML += `
            <li>
                <span><strong>${r.name}</strong> (${r.mobile})</span>
                <span>Pending Amount: Rs ${total.toLocaleString()}</span>
            </li>
        `;
    });
}

function initNotifications() {
    const btn = document.getElementById('notification-btn');
    const panel = document.getElementById('notifications-panel');

    btn.addEventListener('click', () => {
        panel.classList.toggle('hidden');
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
        if(!btn.contains(e.target) && !panel.contains(e.target)) {
            panel.classList.add('hidden');
        }
    });
}

function logActivity(text) {
    const list = document.getElementById('recent-activity-list');
    const li = document.createElement('li');
    const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    li.innerHTML = `<i class="fa-solid fa-clock text-muted"></i> [${time}] ${text}`;
    
    if(list.innerText.includes('No recent activity')) {
        list.innerHTML = '';
    }
    
    list.prepend(li);
    if(list.children.length > 5) {
        list.lastChild.remove();
    }
}

// --- COMMUNICATION INTEGRATION ---
function makeCall(mobile) {
    const formattedMobile = mobile.replace(/\D/g, ''); 
    window.location.href = `tel:+${formattedMobile}`;
}

function sendWhatsApp(mobile, type) {
    // Format number: remove + and leading 0s if any, assume the user inputs with country code e.g., 923...
    const formattedMobile = mobile.replace(/\D/g, ''); 
    let message = "Hello from Town & Country Real Estate and Builders. ";

    if (type === 'RENT') {
        // Find tenant and append bill detail
        const tenant = rentalsData.find(r => r.mobile.replace(/\D/g, '') === formattedMobile);
        if(tenant && tenant.status === 'Unpaid') {
            const total = tenant.rent + tenant.water + tenant.electricity;
            message += `This is a reminder for your pending rent and utilities bill of Rs ${total.toLocaleString()}.`;
        } else {
             message += `We are reaching out to you regarding your rental property.`;
        }
    } else if (type === 'SALE') {
        message += "We are reaching out to you regarding the details of your house available for sale.";
    } else if (type === 'PLOT') {
        message += "We are reaching out to you regarding the details of your plot.";
    }

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${formattedMobile}?text=${encodedMessage}`, '_blank');
}

// --- EXPORT FUNCTIONALITY ---
function exportData(type, format) {
    let dataToExport = [];
    let title = '';

    if (type === 'rentals') {
        dataToExport = rentalsData.map(r => ({
            'Name': r.name,
            'Mobile': r.mobile,
            'Rent (Rs)': r.rent,
            'Water Bill (Rs)': r.water,
            'Electric Bill (Rs)': r.electricity,
            'Total (Rs)': r.rent + r.water + r.electricity,
            'Status': r.status
        }));
        title = 'Rental Management Report';
    } else if (type === 'sales') {
        dataToExport = salesData.map(r => ({
            'Size': r.size,
            'Rooms': r.rooms,
            'Floors': r.floors,
            'Contact': r.contact
        }));
        title = 'House Sales Report';
    } else if (type === 'plots') {
        dataToExport = plotsData.map(r => ({
            'Location/Block': r.location,
            'Street': r.street,
            'Plot No': r.number,
            'Size': r.size,
            'Contact': r.contact
        }));
        title = 'Plots Report';
    }

    if(dataToExport.length === 0) {
        alert('No data to export.');
        return;
    }

    if (format === 'excel') {
        exportToExcel(dataToExport, title);
    } else if (format === 'pdf') {
        exportToPDF(dataToExport, title);
    }
}

function exportToExcel(data, filename) {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, `${filename}.xlsx`);
}

function exportToPDF(data, title) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text(title, 14, 22);
    
    doc.setFontSize(11);
    doc.text("Town & Country Real Estate and Builders", 14, 30);
    
    const headers = Object.keys(data[0]);
    const body = data.map(item => Object.values(item));

    doc.autoTable({
        startY: 35,
        head: [headers],
        body: body,
        theme: 'grid',
        headStyles: { fillColor: [106, 13, 173] } // Purple headers
    });

    doc.save(`${title}.pdf`);
}

// --- GLOBAL SEARCH ---
function initSearch() {
    const searchInput = document.getElementById('global-search');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        
        // Find visible section
        const activeSection = document.querySelector('.content-section.active');
        if(!activeSection) return;
        
        const grid = activeSection.querySelector('.cards-grid');
        if(!grid) return;

        const cards = grid.querySelectorAll('.record-card');
        
        cards.forEach(card => {
            const cardText = card.innerText.toLowerCase();
            if(cardText.includes(query)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}
