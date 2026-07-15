/* ==========================================================================
   Aura Bank - SPA Router & Fully Interactive Application Logic
   Handles views, modal events, card flips, toast popups, and mock bank operations
   ========================================================================== */

// Global App State (Single source of truth)
const AppState = {
  user: {
    firstName: 'Shijnas',
    lastName: 'Yunus',
    email: 'shijnas@aurabank.com',
    role: 'Premium Member',
    avatar: 'user-profile.png'
  },
  accounts: {
    checking: 189230.50,
    savings: 985670.10,
    brokerage: 108550.00,
    crypto: 1000.00
  },
  portfolio: {
    AAPL: { name: 'Apple Inc.', shares: 40, avgPrice: 182.50, cost: 7300, currentPrice: 182.50, gainLoss: 820.00 },
    TSLA: { name: 'Tesla Motors', shares: 25, avgPrice: 240.10, cost: 6002.50, currentPrice: 240.10, gainLoss: -412.50 },
    BTC: { name: 'Bitcoin', shares: 1.2, avgPrice: 62400.00, cost: 74880, currentPrice: 62400.00, gainLoss: 12540.00 },
    NVDA: { name: 'NVIDIA Corp.', shares: 0, avgPrice: 0, cost: 0, currentPrice: 880.00, gainLoss: 0 }
  },
  transactions: [
    { id: 1, name: 'Salary (Stripe)', date: 'July 14, 2026', cat: 'income', amount: 8500.00, type: 'positive', status: 'Completed', icon: 'trending-up' },
    { id: 2, name: 'Apple Store', date: 'July 12, 2026', cat: 'technology', amount: -1299.00, type: 'negative', status: 'Completed', icon: 'laptop' },
    { id: 3, name: 'Netflix Subscription', date: 'July 10, 2026', cat: 'entertainment', amount: -14.99, type: 'negative', status: 'Pending', icon: 'tv' },
    { id: 4, name: 'Spotify Music', date: 'July 09, 2026', cat: 'entertainment', amount: -9.99, type: 'negative', status: 'Completed', icon: 'music' },
    { id: 5, name: 'Amazon Shopping', date: 'July 05, 2026', cat: 'shopping', amount: -89.50, type: 'negative', status: 'Completed', icon: 'shopping-bag' },
    { id: 6, name: 'Alex Johnson Transfer', date: 'June 30, 2026', cat: 'income', amount: 450.00, type: 'positive', status: 'Completed', icon: 'arrow-left-right' }
  ],
  bills: [
    { id: 'bill-1', name: 'Netflix Subscription', date: 'Due July 20, 2026', amount: 14.99, status: 'Pending', statusClass: 'pending' },
    { id: 'bill-2', name: 'Electricity Bill', date: 'Due July 22, 2026', amount: 142.50, status: 'Pending', statusClass: 'pending' },
    { id: 'bill-3', name: 'Internet Fiber', date: 'Due July 25, 2026', amount: 79.99, status: 'Pending', statusClass: 'pending' },
    { id: 'bill-4', name: 'Credit Card Minimum', date: 'Due July 28, 2026', amount: 1280.00, status: 'Due Soon', statusClass: 'danger' }
  ],
  goals: [
    { id: 'goal-1', name: 'Vacation', current: 8500, target: 10000, pct: 85, color: 'purple', icon: 'palmtree' },
    { id: 'goal-2', name: 'House Downpayment', current: 125000, target: 250000, pct: 50, color: 'cyan', icon: 'home' },
    { id: 'goal-3', name: 'Emergency Fund', current: 15000, target: 15000, pct: 100, color: 'green', icon: 'shield' },
    { id: 'goal-4', name: 'Education Fund', current: 12000, target: 30000, pct: 40, color: 'blue', icon: 'graduation-cap' }
  ],
  notifications: [
    { id: 1, text: 'Security login detected from Chrome (Windows) at 01:02 AM', unread: true, time: '3 mins ago' },
    { id: 2, text: 'Your monthly dividend payout of ₹450.00 has been credited.', unread: true, time: '2 hours ago' },
    { id: 3, text: 'Credit card payment minimum due in 13 days.', unread: false, time: '1 day ago' },
    { id: 4, text: 'Aura AI recommends reducing dining expenses this week.', unread: false, time: '2 days ago' }
  ],
  messages: [
    { id: 1, sender: 'Alex Johnson', text: 'Hey Shijnas, did you review the real estate investments breakdown?', time: '10m ago' },
    { id: 2, sender: 'Aura Premium Assistant', text: 'Good morning! Your custom Q3 advisory document is ready.', time: '1h ago' }
  ]
};

// Global references for ApexCharts instances
let charts = {};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize standard framework features
  lucide.createIcons();
  initSPARouter();
  initHeaderDropdowns();
  initKeyboardShortcuts();
  initMouseGlowEffect();
  initThemeToggle();
  
  // Custom Interactive Components
  initCardFlip();
  initModalListeners();
  initSettingsForm();
  initBudgetSliders();
  initQuickTradeForm();
  initLoansView();
  initAccountsView();
  initProfileView();
  
  // Data Population & Live Render
  refreshFinancialSummary();
  renderTransactionsList();
  renderTransactionsTable();
  renderBillsList();
  renderSavingsGoals();
  renderNotificationDropdown();
  renderMessagesDropdown();
  renderNotificationCenter();
  
  // Setup Chart Components
  initAllCharts();
});

/* ==========================================================================
   SPA Router System
   ========================================================================== */
function initSPARouter() {
  const navItems = document.querySelectorAll('.nav-item');
  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  const viewPanes = document.querySelectorAll('.view-pane');
  
  function switchView(targetViewId) {
    // Hide all view panels
    viewPanes.forEach(pane => pane.classList.remove('active'));
    
    // Show active panel
    const targetPane = document.getElementById(targetViewId);
    if (targetPane) {
      targetPane.classList.add('active');
    }
    
    // Sync navigation active state classes (Desktop Sidebar)
    navItems.forEach(item => {
      if (item.getAttribute('data-target') === targetViewId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
    
    // Sync navigation active state classes (Mobile Bottom Bar)
    mobileNavItems.forEach(item => {
      if (item.getAttribute('data-target') === targetViewId) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Close sidebars on mobile automatically after clicking
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
      sidebar.classList.remove('open');
    }
    
    // Re-trigger layout checks for ApexCharts inside the view if it is shown
    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 100);

    // Toast current routing action
    const viewFriendlyName = targetViewId.replace('view-', '').toUpperCase();
    showToast(`Loaded ${viewFriendlyName} view`, 'info');
  }

  // Bind desktop navigation events
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-target');
      if (target) switchView(target);
    });
  });

  // Bind mobile navigation events
  mobileNavItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.getAttribute('data-target');
      if (target) switchView(target);
    });
  });

  // Quick CTA redirects
  const txViewAllLink = document.getElementById('txViewAllLink');
  if (txViewAllLink) {
    txViewAllLink.addEventListener('click', () => switchView('view-transactions'));
  }

  // Profile dropdown redirect
  const profileMenuSettings = document.querySelectorAll('#profileDropdown .profile-dropdown-menu li');
  profileMenuSettings.forEach(li => {
    li.addEventListener('click', () => {
      const action = li.getAttribute('data-action');
      const dropdown = document.getElementById('profileDropdown');
      if (dropdown) dropdown.classList.add('hidden');
      if (action) switchView(action);
    });
  });

  // Mobile menu toggle trigger
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', (e) => {
      sidebar.classList.toggle('open');
      e.stopPropagation();
    });
    
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 992 && sidebar.classList.contains('open')) {
        if (!sidebar.contains(e.target) && e.target !== menuToggle) {
          sidebar.classList.remove('open');
        }
      }
    });
  }
}

/* ==========================================================================
   Header Dropdowns & Notifications
   ========================================================================== */
function initHeaderDropdowns() {
  const messagesBtn = document.getElementById('messagesBtn');
  const messagesDropdown = document.getElementById('messagesDropdown');
  
  const notificationsBtn = document.getElementById('notificationsBtn');
  const notificationsDropdown = document.getElementById('notificationsDropdown');
  
  const profileTrigger = document.getElementById('profileDropdownTrigger');
  const profileDropdown = document.getElementById('profileDropdown');

  const spendingMonthBtn = document.getElementById('spendingMonthDropdownBtn');
  const spendingMonthDropdown = document.getElementById('spendingMonthDropdown');
  
  // Utility function to close all dropdowns
  function closeAllDropdowns() {
    if (messagesDropdown) messagesDropdown.classList.add('hidden');
    if (notificationsDropdown) notificationsDropdown.classList.add('hidden');
    if (profileDropdown) profileDropdown.classList.add('hidden');
    if (spendingMonthDropdown) spendingMonthDropdown.classList.add('hidden');
  }

  function toggleDropdown(dropdown, event) {
    event.stopPropagation();
    const isHidden = dropdown.classList.contains('hidden');
    closeAllDropdowns();
    if (isHidden) {
      dropdown.classList.remove('hidden');
    }
  }

  if (messagesBtn && messagesDropdown) {
    messagesBtn.addEventListener('click', (e) => toggleDropdown(messagesDropdown, e));
  }
  
  if (notificationsBtn && notificationsDropdown) {
    notificationsBtn.addEventListener('click', (e) => toggleDropdown(notificationsDropdown, e));
  }
  
  if (profileTrigger && profileDropdown) {
    profileTrigger.addEventListener('click', (e) => toggleDropdown(profileDropdown, e));
  }

  if (spendingMonthBtn && spendingMonthDropdown) {
    spendingMonthBtn.addEventListener('click', (e) => toggleDropdown(spendingMonthDropdown, e));
    
    // Bind selection clicks inside months dropdown
    spendingMonthDropdown.querySelectorAll('li').forEach(item => {
      item.addEventListener('click', (e) => {
        const val = item.getAttribute('data-val');
        spendingMonthBtn.innerHTML = `${val} <i data-lucide="chevron-down"></i>`;
        lucide.createIcons();
        spendingMonthDropdown.classList.add('hidden');
        
        // Randomize spending radial percentage slightly for UI responsiveness
        const newProgress = val === 'July' ? 74.8 : (val === 'June' ? 62.1 : 89.4);
        if (charts.spendingRadial) {
          charts.spendingRadial.updateSeries([newProgress]);
        }
        showToast(`Updated spending analytics data for ${val}`, 'success');
        e.stopPropagation();
      });
    });
  }

  // Dismiss dropdowns when clicking anywhere outside
  document.addEventListener('click', () => {
    closeAllDropdowns();
  });

  // Prevent closing when clicking inside panels
  const panels = document.querySelectorAll('.header-dropdown-panel');
  panels.forEach(panel => {
    panel.addEventListener('click', (e) => e.stopPropagation());
  });

  // Clear all notifications action
  const clearBtn = document.getElementById('clearAllNotificationsBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      AppState.notifications = [];
      renderNotificationDropdown();
      renderNotificationCenter();
      updateNotificationBadges();
      showToast('Notifications inbox cleared', 'info');
    });
  }
}

function updateNotificationBadges() {
  const unreadCount = AppState.notifications.filter(n => n.unread).length;
  const sidebarBadge = document.getElementById('sidebarNotificationBadge');
  const dotIndicator = document.getElementById('headerNotificationDot');
  
  if (sidebarBadge) {
    if (unreadCount > 0) {
      sidebarBadge.textContent = unreadCount;
      sidebarBadge.style.display = 'block';
    } else {
      sidebarBadge.style.display = 'none';
    }
  }
  
  if (dotIndicator) {
    if (unreadCount > 0) {
      dotIndicator.style.display = 'block';
    } else {
      dotIndicator.style.display = 'none';
    }
  }
}

/* ==========================================================================
   Modals Engine (Show/Hide Glass Modals)
   ========================================================================== */
function initModalListeners() {
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const appModal = document.getElementById('appModal');
  
  if (modalCloseBtn && appModal) {
    modalCloseBtn.addEventListener('click', closeModal);
    
    // Close modal on background click
    appModal.addEventListener('click', (e) => {
      if (e.target === appModal) {
        closeModal();
      }
    });
  }
}

function showModal(title, bodyHtml, footerHtml = '') {
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalFooter = document.getElementById('modalFooter');
  const appModal = document.getElementById('appModal');
  
  if (modalTitle && modalBody && modalFooter && appModal) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalFooter.innerHTML = footerHtml;
    
    // Enable icons if generated dynamically in body
    lucide.createIcons();
    
    // Show modal
    appModal.classList.remove('hidden');
  }
}

function closeModal() {
  const appModal = document.getElementById('appModal');
  if (appModal) {
    appModal.classList.add('hidden');
  }
}

/* ==========================================================================
   Toast Alert Notification System
   ========================================================================== */
function showToast(message, type = 'info') {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let iconName = 'info';
  if (type === 'success') iconName = 'check-circle';
  else if (type === 'warn') iconName = 'alert-triangle';
  
  toast.innerHTML = `
    <div class="toast-content-wrapper">
      <div class="toast-type-icon">
        <i data-lucide="${iconName}"></i>
      </div>
      <span class="toast-message">${message}</span>
    </div>
    <button class="toast-close"><i data-lucide="x"></i></button>
  `;
  
  toastContainer.appendChild(toast);
  lucide.createIcons();
  
  // Close action
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => removeToast(toast));
  
  // Auto remove toast
  setTimeout(() => {
    if (toast.parentNode) {
      removeToast(toast);
    }
  }, 4000);
}

function removeToast(toast) {
  toast.classList.add('removing');
  toast.addEventListener('animationend', () => {
    if (toast.parentNode) {
      toast.parentNode.removeChild(toast);
    }
  });
}

/* ==========================================================================
   Keyboard Shortcuts & Global Interactions
   ========================================================================== */
function initKeyboardShortcuts() {
  // Shortcut: Cmd/Ctrl + K focuses search bar
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      const input = document.getElementById('globalSearchInput');
      if (input) {
        input.focus();
        showToast('Search input focused', 'info');
      }
    }
  });

  // Logout triggers
  const logoutBtn = document.getElementById('logoutBtn');
  const dropdownLogout = document.getElementById('profileDropdownLogout');
  
  function handleLogout() {
    showModal(
      'Confirm Sign Out',
      '<p>Are you sure you want to end your current session with Aura Bank? All background data listeners will close.</p>',
      `
        <button class="modal-btn-cancel" onclick="closeModal()">Cancel</button>
        <button class="action-btn-primary" style="background:var(--accent-red);box-shadow:none;" onclick="executeLogout()">Sign Out</button>
      `
    );
  }

  if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
  if (dropdownLogout) dropdownLogout.addEventListener('click', handleLogout);
  
  // Make executeLogout available globally
  window.executeLogout = () => {
    closeModal();
    showToast('Signed out successfully! Redirecting...', 'success');
    setTimeout(() => {
      window.location.reload();
    }, 1500);
  };
}

// 3D Credit Card Rotation Toggle
function initCardFlip() {
  const dashboardCard = document.getElementById('premiumCreditCard');
  const viewCardsPlatinum = document.getElementById('viewCardsPlatinum');
  
  if (dashboardCard) {
    dashboardCard.addEventListener('click', () => {
      dashboardCard.classList.toggle('flipped');
      showToast('Flipped Credit Card', 'info');
    });
  }

  if (viewCardsPlatinum) {
    viewCardsPlatinum.addEventListener('click', () => {
      viewCardsPlatinum.classList.toggle('flipped');
      showToast('Flipped Card details view', 'info');
    });
  }
}

// Mouse Follower Glowing Spotlights on Cards
function initMouseGlowEffect() {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.style.setProperty('--mouse-x', '0px');
    card.style.setProperty('--mouse-y', '0px');
    
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// Global Theme Toggle btn
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  const darkIcon = document.querySelector('.theme-icon-dark');
  const lightIcon = document.querySelector('.theme-icon-light');
  
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme');
      if (currentTheme === 'light') {
        document.body.removeAttribute('data-theme');
        darkIcon.classList.remove('hidden');
        lightIcon.classList.add('hidden');
        showToast('Swapped to Amethyst Dark Theme', 'success');
      } else {
        document.body.setAttribute('data-theme', 'light');
        darkIcon.classList.add('hidden');
        lightIcon.classList.remove('hidden');
        showToast('Swapped to Aura Light Theme', 'success');
      }
      
      // Update charts coloring dynamically after theme swap
      setTimeout(() => {
        initAllCharts();
      }, 300);
    });
  }
}

/* ==========================================================================
   State & UI Updates
   ========================================================================== */

function refreshFinancialSummary() {
  // Compute total balance based on accounts
  const total = AppState.accounts.checking + AppState.accounts.savings + AppState.accounts.brokerage + AppState.accounts.crypto;
  
  // Update dashboard values
  const dashboardBalanceEl = document.getElementById('dashboardTotalBalance');
  if (dashboardBalanceEl) {
    dashboardBalanceEl.textContent = `₹${total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }
}

// Render dynamic transactions lists
function renderTransactionsList() {
  const txListContainer = document.getElementById('transactionsList');
  if (!txListContainer) return;
  
  // Sort latest first
  const latestTx = [...AppState.transactions].slice(0, 5);
  
  txListContainer.innerHTML = latestTx.map(tx => `
    <div class="transaction-item">
      <div class="tx-left">
        <div class="tx-icon-wrapper">
          <i data-lucide="${tx.icon}"></i>
        </div>
        <div class="tx-info">
          <span class="tx-name">${tx.name}</span>
          <div class="tx-date-cat">
            <span>${tx.date}</span>
            <span class="tx-cat-badge">${tx.cat}</span>
          </div>
        </div>
      </div>
      <div class="tx-right">
        <span class="tx-amount ${tx.type}">${tx.type === 'positive' ? '+' : ''}₹${Math.abs(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        <span class="tx-status">${tx.status}</span>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
}

// Render detailed transaction table inside Transactions View
function renderTransactionsTable() {
  const body = document.getElementById('txHistoryTableBody');
  if (!body) return;
  
  body.innerHTML = AppState.transactions.map(tx => `
    <tr>
      <td>
        <div class="tx-left">
          <div class="tx-icon-wrapper"><i data-lucide="${tx.icon}"></i></div>
          <span class="tx-name">${tx.name}</span>
        </div>
      </td>
      <td>${tx.date}</td>
      <td><span class="tx-cat-badge">${tx.cat}</span></td>
      <td>${tx.status}</td>
      <td class="align-right"><strong class="tx-amount ${tx.type}">${tx.type === 'positive' ? '+' : ''}₹${Math.abs(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
    </tr>
  `).join('');
  
  lucide.createIcons();
}

// Render Upcoming Bills list & Pay Interaction
function renderBillsList() {
  const billsContainer = document.getElementById('billsList');
  const badge = document.getElementById('upcomingBillsBadge');
  
  if (!billsContainer) return;
  
  if (badge) {
    badge.textContent = `${AppState.bills.length} Due`;
  }
  
  if (AppState.bills.length === 0) {
    billsContainer.innerHTML = '<p class="card-desc" style="text-align:center;padding:20px 0;">All bills are fully paid!</p>';
    return;
  }
  
  billsContainer.innerHTML = AppState.bills.map(bill => `
    <div class="bill-item">
      <div class="bill-left">
        <div class="bill-logo-wrap">${bill.name.charAt(0)}</div>
        <div class="bill-info">
          <span class="bill-name">${bill.name}</span>
          <span class="bill-due">${bill.date}</span>
        </div>
      </div>
      <div class="bill-right">
        <span class="bill-amount">₹${bill.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        <span class="bill-status ${bill.statusClass}" onclick="openPayBillModal('${bill.id}')">${bill.status}</span>
      </div>
    </div>
  `).join('');
}

// Function to handle Quick Paying upcoming bills
window.openPayBillModal = (billId) => {
  const bill = AppState.bills.find(b => b.id === billId);
  if (!bill) return;
  
  showModal(
    'Pay Bill',
    `
      <div class="form-group">
        <p class="card-desc" style="font-size:0.95rem;margin-bottom:14px;">Would you like to pay <strong>${bill.name}</strong> immediately?</p>
        <div class="radial-stats" style="margin-bottom:16px;">
          <div class="stat-item">
            <span class="stat-label">Amount</span>
            <span class="stat-val" style="font-size:1.15rem;color:var(--text-primary)">₹${bill.amount.toLocaleString()}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Checking Balance</span>
            <span class="stat-val">₹${AppState.accounts.checking.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `,
    `
      <button class="modal-btn-cancel" onclick="closeModal()">Cancel</button>
      <button class="action-btn-primary" onclick="confirmPayBill('${bill.id}')">Pay Now</button>
    `
  );
};

window.confirmPayBill = (billId) => {
  const billIndex = AppState.bills.findIndex(b => b.id === billId);
  if (billIndex === -1) return;
  
  const bill = AppState.bills[billIndex];
  
  // Check funds
  if (AppState.accounts.checking < bill.amount) {
    showToast('Insufficient funds in Checking Account', 'warn');
    closeModal();
    return;
  }
  
  // Deduct funds
  AppState.accounts.checking -= bill.amount;
  
  // Add transaction
  AppState.transactions.unshift({
    id: Date.now(),
    name: `Paid Bill (${bill.name})`,
    date: 'Today',
    cat: 'subscriptions',
    amount: -bill.amount,
    type: 'negative',
    status: 'Completed',
    icon: 'tv'
  });
  
  // Remove bill from queue
  AppState.bills.splice(billIndex, 1);
  
  // Refresh UI
  closeModal();
  refreshFinancialSummary();
  renderTransactionsList();
  renderTransactionsTable();
  renderBillsList();
  
  // Trigger animations in charts
  if (charts.incomeExpense) {
    // Subtract from expenses dataset slightly to match changes
    const currentSeries = charts.incomeExpense.w.config.series[1].data;
    currentSeries[currentSeries.length - 1] += Math.round(bill.amount);
    charts.incomeExpense.updateSeries([
      { name: 'Income', data: charts.incomeExpense.w.config.series[0].data },
      { name: 'Expenses', data: currentSeries }
    ]);
  }
  
  showToast(`Paid ₹${bill.amount.toLocaleString()} to ${bill.name} successfully`, 'success');
};

// Render Savings Goals progress circles
function renderSavingsGoals() {
  const container = document.getElementById('savingsGoalsContainer');
  if (!container) return;
  
  container.innerHTML = AppState.goals.map(goal => {
    const radius = 18;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (goal.pct / 100) * circ;
    
    return `
      <div class="goal-item">
        <div class="goal-progress-circle ${goal.color}">
          <svg viewBox="0 0 44 44">
            <circle class="bg-ring" cx="22" cy="22" r="${radius}"></circle>
            <circle class="progress-ring" cx="22" cy="22" r="${radius}" 
              stroke-dasharray="${circ}" 
              stroke-dashoffset="${offset}">
            </circle>
          </svg>
          <div class="goal-icon-inner">
            <i data-lucide="${goal.icon}" style="width: 14px; height: 14px;"></i>
          </div>
        </div>
        <div class="goal-details">
          <div class="goal-header">
            <span class="goal-name">${goal.name}</span>
            <span class="goal-percent">${goal.pct}%</span>
          </div>
          <div class="goal-track">
            ₹${goal.current.toLocaleString()} saved of <span class="goal-target">₹${goal.target.toLocaleString()}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
  
  lucide.createIcons();
  
  // Bind ADD goal button action listener
  const addBtn = document.getElementById('addSavingsGoalBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      showModal(
        'Add New Savings Goal',
        `
          <form id="addGoalForm" onsubmit="event.preventDefault(); submitNewGoal();">
            <div class="form-group" style="margin-bottom:14px;">
              <label>Goal Name</label>
              <input type="text" id="goalInputName" class="form-input" required placeholder="e.g. Electric Vehicle">
            </div>
            <div class="form-grid" style="margin-bottom:14px;">
              <div class="form-group">
                <label>Target Amount (₹)</label>
                <input type="number" id="goalInputTarget" class="form-input" required min="100">
              </div>
              <div class="form-group">
                <label>Initial Balance (₹)</label>
                <input type="number" id="goalInputInitial" class="form-input" value="0" min="0">
              </div>
            </div>
            <div class="form-group" style="margin-bottom:14px;">
              <label>Goal Icon Category</label>
              <select id="goalInputIcon" class="form-select">
                <option value="heart">Heart / Health</option>
                <option value="car">Car / Travel</option>
                <option value="plane">Plane / Flight</option>
                <option value="gift">Gift / Purchase</option>
                <option value="home">Home / Property</option>
              </select>
            </div>
            <button type="submit" class="action-btn-primary full-width-btn" style="margin-top:10px;">Create Goal</button>
          </form>
        `
      );
    });
  }
}

// Function to process new Savings Goal form submissions
window.submitNewGoal = () => {
  const name = document.getElementById('goalInputName').value;
  const target = parseFloat(document.getElementById('goalInputTarget').value);
  const initial = parseFloat(document.getElementById('goalInputInitial').value) || 0;
  const icon = document.getElementById('goalInputIcon').value;
  
  if (initial > target) {
    showToast('Initial savings cannot exceed target goal amount', 'warn');
    return;
  }
  
  const pct = Math.round((initial / target) * 100);
  
  // Assign random neon color class
  const colors = ['purple', 'cyan', 'blue', 'green'];
  const randomColor = colors[AppState.goals.length % colors.length];
  
  AppState.goals.push({
    id: `goal-${Date.now()}`,
    name,
    current: initial,
    target,
    pct,
    color: randomColor,
    icon
  });
  
  closeModal();
  renderSavingsGoals();
  showToast(`Goal "${name}" created successfully!`, 'success');
};

// Render dropdowns dynamically
function renderNotificationDropdown() {
  const list = document.getElementById('notificationsDropdownList');
  if (!list) return;
  
  if (AppState.notifications.length === 0) {
    list.innerHTML = '<p class="card-desc" style="text-align:center;padding:24px 0;">No new alerts</p>';
    return;
  }
  
  list.innerHTML = AppState.notifications.map(n => `
    <div class="dropdown-item-alert ${n.unread ? 'unread' : ''}">
      <div class="alert-circle-icon"><i data-lucide="bell"></i></div>
      <div class="alert-text-content">
        <span class="alert-message-text">${n.text}</span>
        <span class="alert-time">${n.time}</span>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
}

function renderMessagesDropdown() {
  const list = document.getElementById('messagesDropdownList');
  if (!list) return;
  
  list.innerHTML = AppState.messages.map(m => `
    <div class="dropdown-item-alert">
      <div class="alert-circle-icon" style="background:rgba(59,130,246,0.15);color:var(--accent-blue)"><i data-lucide="user"></i></div>
      <div class="alert-text-content">
        <span class="alert-message-text"><strong>${m.sender}</strong>: ${m.text}</span>
        <span class="alert-time">${m.time}</span>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
}

function renderNotificationCenter() {
  const list = document.getElementById('notificationCenterList');
  if (!list) return;
  
  if (AppState.notifications.length === 0) {
    list.innerHTML = '<p class="card-desc" style="text-align:center;padding:40px 0;">No active alerts inside your inbox.</p>';
    return;
  }
  
  list.innerHTML = AppState.notifications.map(n => `
    <div class="insight-item ${n.unread ? 'purple' : 'blue'}" style="margin-bottom:12px;">
      <div class="insight-icon-glow">
        <i data-lucide="bell"></i>
      </div>
      <div class="insight-text" style="display:flex;justify-content:space-between;width:100%;align-items:center;">
        <span>${n.text}</span>
        <span class="card-desc">${n.time}</span>
      </div>
    </div>
  `).join('');
  
  lucide.createIcons();
  
  // Clear notification center link click
  const clearLink = document.getElementById('clearNotificationCenterBtn');
  if (clearLink) {
    clearLink.addEventListener('click', () => {
      AppState.notifications = [];
      renderNotificationDropdown();
      renderNotificationCenter();
      updateNotificationBadges();
      showToast('Notifications history cleared', 'success');
    });
  }
}

/* ==========================================================================
   Page Forms and Sliders
   ========================================================================== */

function initSettingsForm() {
  const form = document.getElementById('settingsForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const first = document.getElementById('settingsFirstName').value;
      const last = document.getElementById('settingsLastName').value;
      const email = document.getElementById('settingsEmail').value;
      
      AppState.user.firstName = first;
      AppState.user.lastName = last;
      AppState.user.email = email;
      
      // Update top-nav greetings
      const greeting = document.getElementById('topNavGreeting');
      if (greeting) {
        greeting.textContent = `Welcome, ${first} ${last}! 👋`;
      }
      
      // Update sidebar username
      const profileName = document.querySelector('.user-details .user-name');
      if (profileName) {
        profileName.textContent = `${first} ${last}`;
      }
      
      showToast('System preferences saved successfully', 'success');
    });
  }
}

function initBudgetSliders() {
  const sliders = document.querySelectorAll('.budget-range-slider');
  sliders.forEach(slider => {
    slider.addEventListener('input', () => {
      const targetId = slider.getAttribute('data-target');
      const valEl = document.getElementById(targetId);
      const current = parseFloat(slider.getAttribute('data-current'));
      const limit = parseFloat(slider.value);
      
      if (valEl) {
        valEl.textContent = `₹${current.toLocaleString()} / ₹${limit.toLocaleString()}`;
      }
    });
  });
  
  const saveBtn = document.getElementById('saveBudgetSettingsBtn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      showToast('New budget allocations locked', 'success');
    });
  }
}

function initQuickTradeForm() {
  const form = document.getElementById('quickTradeForm');
  if (form) {
    // Render portfolio initial load
    renderPortfolio();
    updateQuickTradeSourceLabel();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const asset = document.getElementById('tradeAssetSymbol').value;
      const units = parseFloat(document.getElementById('tradeUnits').value);
      if (isNaN(units) || units <= 0) {
        showToast('Please enter a valid shares count', 'warn');
        return;
      }
      
      // Mock quote lookup
      const quotes = { AAPL: 182.50, TSLA: 240.10, BTC: 62400.00, NVDA: 880.00 };
      const price = quotes[asset] || 100.00;
      const cost = price * units;
      
      if (AppState.accounts.checking < cost) {
        showToast('Insufficient checking account liquidity', 'warn');
        return;
      }
      
      // DeductChecking
      AppState.accounts.checking -= cost;
      
      // Update AppState.portfolio
      const currentAsset = AppState.portfolio[asset];
      if (currentAsset) {
        const totalPreviousCost = currentAsset.shares * currentAsset.avgPrice;
        const totalNewCost = totalPreviousCost + cost;
        currentAsset.shares += units;
        currentAsset.avgPrice = totalNewCost / currentAsset.shares;
        currentAsset.cost = totalNewCost;
        currentAsset.currentPrice = price;
      }
      
      // Add transaction record
      AppState.transactions.unshift({
        id: Date.now(),
        name: `Invested in ${asset}`,
        date: 'Today',
        cat: 'loans',
        amount: -cost,
        type: 'negative',
        status: 'Completed',
        icon: 'trending-up'
      });
      
      // Update Quick Trade Select Label Option
      updateQuickTradeSourceLabel();
      
      // Refresh summaries
      renderPortfolio();
      refreshFinancialSummary();
      renderTransactionsList();
      renderTransactionsTable();
      
      showToast(`Bought ${units} ${asset} for ₹${cost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, 'success');
    });
  }
}

function updateQuickTradeSourceLabel() {
  const sourceSelect = document.querySelector('#quickTradeForm select:last-of-type option');
  if (sourceSelect) {
    sourceSelect.textContent = `Main Checking Account (₹${AppState.accounts.checking.toLocaleString('en-IN', { minimumFractionDigits: 2 })})`;
  }
}

function renderPortfolio() {
  const listEl = document.getElementById('portfolioHoldingsList');
  if (!listEl) return;

  let totalMarketValue = 0;
  let totalCost = 0;

  // Render holdings list items
  let holdingsHTML = '';
  Object.keys(AppState.portfolio).forEach(symbol => {
    const item = AppState.portfolio[symbol];
    if (item.shares > 0) {
      const itemCost = item.shares * item.avgPrice;
      const itemMarketValue = item.shares * item.currentPrice;
      const gainLoss = itemMarketValue - itemCost;
      const gainLossClass = gainLoss >= 0 ? 'positive' : 'negative';
      const gainLossSign = gainLoss >= 0 ? '+' : '';

      totalCost += itemCost;
      totalMarketValue += itemMarketValue;

      holdingsHTML += `
        <div class="holding-item">
          <span><strong>${symbol}</strong> - ${item.name}</span>
          <span>${item.shares} ${symbol === 'BTC' ? 'BTC' : 'Shares'}</span>
          <span>₹${item.avgPrice.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          <span class="${gainLossClass}">${gainLossSign}₹${gainLoss.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      `;
    }
  });

  listEl.innerHTML = holdingsHTML || `<div style="text-align:center;padding:20px;color:var(--text-muted);">No assets in your portfolio yet.</div>`;

  // Update AppState.accounts.brokerage to match totalMarketValue
  AppState.accounts.brokerage = totalMarketValue;

  // Calculate returns
  const totalReturns = totalMarketValue - totalCost;
  const returnsPercent = totalCost > 0 ? (totalReturns / totalCost) * 100 : 0;
  const returnsClass = totalReturns >= 0 ? 'positive' : 'negative';
  const returnsSign = totalReturns >= 0 ? '+' : '';

  // Update summary DOM stats
  const marketValEl = document.getElementById('portfolioMarketValue');
  const totalCostEl = document.getElementById('portfolioTotalCost');
  const returnsEl = document.getElementById('portfolioTotalReturns');

  if (marketValEl) {
    marketValEl.textContent = `₹${totalMarketValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }
  if (totalCostEl) {
    totalCostEl.textContent = `₹${totalCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
  }
  if (returnsEl) {
    returnsEl.textContent = `${returnsSign}₹${totalReturns.toLocaleString('en-IN', { minimumFractionDigits: 2 })} (${returnsPercent.toFixed(1)}%)`;
    returnsEl.className = returnsClass;
  }
}

function initLoansView() {
  const payButtons = document.querySelectorAll('.make-payment-btn');
  payButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const loanName = btn.getAttribute('data-loan');
      const amount = parseFloat(btn.getAttribute('data-amount'));
      
      showModal(
        'Confirm Loan Payment',
        `
          <div class="form-group">
            <p class="card-desc" style="font-size:0.95rem;margin-bottom:14px;">Confirm making a payment of <strong>₹${amount.toLocaleString()}</strong> to your <strong>${loanName}</strong> account?</p>
            <div class="radial-stats" style="margin-bottom:16px;">
              <div class="stat-item">
                <span class="stat-label">Payment Amount</span>
                <span class="stat-val" style="font-size:1.15rem;color:var(--text-primary)">₹${amount.toLocaleString()}</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">From Account</span>
                <span class="stat-val">Main Checking (₹${AppState.accounts.checking.toLocaleString()})</span>
              </div>
            </div>
          </div>
        `,
        `
          <button class="modal-btn-cancel" onclick="closeModal()">Cancel</button>
          <button class="action-btn-primary" onclick="confirmLoanPayment('${loanName}', ${amount})">Confirm Payment</button>
        `
      );
    });
  });
}

window.confirmLoanPayment = (loanName, amount) => {
  if (AppState.accounts.checking < amount) {
    showToast('Insufficient funds in Checking Account', 'warn');
    closeModal();
    return;
  }
  
  // Deduct
  AppState.accounts.checking -= amount;
  
  // Add transaction
  AppState.transactions.unshift({
    id: Date.now(),
    name: `Loan Pay (${loanName})`,
    date: 'Today',
    cat: 'loans',
    amount: -amount,
    type: 'negative',
    status: 'Completed',
    icon: 'banknote'
  });
  
  // Update loan visual balances in DOM
  const loanCards = document.querySelectorAll('.loan-status-card');
  loanCards.forEach(card => {
    const label = card.querySelector('.card-label').textContent;
    if (label.includes(loanName) || (loanName === 'Mortgage' && label.includes('Mortgage')) || (loanName === 'Auto Loan' && label.includes('SUV'))) {
      const balanceEl = card.querySelector('.loan-balance');
      if (balanceEl) {
        let currentBalance = parseFloat(balanceEl.textContent.replace(/[^0-9.]/g, ''));
        let newBalance = Math.max(0, currentBalance - amount);
        balanceEl.textContent = `₹${newBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
      }
      // Replace the payment button and due date block with a green "Paid" label
      const alignRight = card.querySelector('.align-right');
      if (alignRight) {
        alignRight.innerHTML = `
          <span style="color: var(--accent-green); background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.15); padding: 6px 16px; border-radius: 12px; font-weight: 600; font-size: 0.8rem; display: inline-block; box-shadow: 0 0 10px rgba(34, 197, 94, 0.1);">Paid</span>
        `;
      }
    }
  });

  closeModal();
  refreshFinancialSummary();
  renderTransactionsList();
  renderTransactionsTable();
  
  showToast(`Paid ₹${amount.toLocaleString()} towards ${loanName}`, 'success');
};

function initAccountsView() {
  const transferButtons = document.querySelectorAll('.quick-transfer-btn');
  transferButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const accountName = btn.getAttribute('data-account');
      
      showModal(
        'Account Transfer',
        `
          <form id="modalTransferForm" onsubmit="event.preventDefault(); submitAccountTransfer();">
            <div class="form-group" style="margin-bottom:14px;">
              <label>Source Account</label>
              <select id="transferSrc" class="form-select">
                <option value="checking" ${accountName === 'Checking' ? 'selected' : ''}>Main Checking (₹${AppState.accounts.checking.toLocaleString()})</option>
                <option value="savings" ${accountName === 'Savings' ? 'selected' : ''}>Premium Savings (₹${AppState.accounts.savings.toLocaleString()})</option>
                <option value="brokerage" ${accountName === 'Brokerage' ? 'selected' : ''}>Investment Brokerage (₹${AppState.accounts.brokerage.toLocaleString()})</option>
                <option value="crypto" ${accountName === 'Crypto' ? 'selected' : ''}>Crypto Wallet (₹${AppState.accounts.crypto.toLocaleString()})</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:14px;">
              <label>Destination Account</label>
              <select id="transferDest" class="form-select">
                <option value="checking">Main Checking (₹${AppState.accounts.checking.toLocaleString()})</option>
                <option value="savings" ${accountName !== 'Savings' ? 'selected' : ''}>Premium Savings (₹${AppState.accounts.savings.toLocaleString()})</option>
                <option value="brokerage">Investment Brokerage (₹${AppState.accounts.brokerage.toLocaleString()})</option>
                <option value="crypto">Crypto Wallet (₹${AppState.accounts.crypto.toLocaleString()})</option>
              </select>
            </div>
            <div class="form-group" style="margin-bottom:14px;">
              <label>Amount (₹)</label>
              <input type="number" id="transferAmount" class="form-input" min="1" step="any" required placeholder="Enter amount to transfer">
            </div>
            <button type="submit" class="action-btn-primary full-width-btn" style="margin-top:10px;">Transfer Funds</button>
          </form>
        `
      );
    });
  });
}

window.submitAccountTransfer = () => {
  const src = document.getElementById('transferSrc').value;
  const dest = document.getElementById('transferDest').value;
  const amount = parseFloat(document.getElementById('transferAmount').value);
  
  if (src === dest) {
    showToast('Source and destination accounts must be different', 'warn');
    return;
  }
  
  if (AppState.accounts[src] < amount) {
    showToast(`Insufficient balance in source account (${src})`, 'warn');
    return;
  }
  
  AppState.accounts[src] -= amount;
  AppState.accounts[dest] += amount;
  
  AppState.transactions.unshift({
    id: Date.now(),
    name: `Transfer: ${src.toUpperCase()} to ${dest.toUpperCase()}`,
    date: 'Today',
    cat: 'income',
    amount: amount,
    type: 'positive',
    status: 'Completed',
    icon: 'arrow-left-right'
  });
  
  const detailCards = document.querySelectorAll('.account-detail-card');
  const accKeys = ['Checking', 'Savings', 'Brokerage', 'Crypto'];
  
  detailCards.forEach(card => {
    const label = card.querySelector('.card-label').textContent;
    accKeys.forEach(key => {
      if (label.includes(key)) {
        const balanceEl = card.querySelector('.account-balance');
        const stateKey = key.toLowerCase();
        if (balanceEl && AppState.accounts[stateKey] !== undefined) {
          balanceEl.textContent = `₹${AppState.accounts[stateKey].toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        }
      }
    });
  });
  
  closeModal();
  refreshFinancialSummary();
  renderTransactionsList();
  renderTransactionsTable();
  
  showToast(`Transferred ₹${amount.toLocaleString()} from ${src.toUpperCase()} to ${dest.toUpperCase()}`, 'success');
};

function initProfileView() {
  const form = document.getElementById('profileForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const first = document.getElementById('profileFirstName').value;
      const last = document.getElementById('profileLastName').value;
      const email = document.getElementById('profileEmail').value;
      const phone = document.getElementById('profilePhone').value;
      
      // Update AppState
      AppState.user.firstName = first;
      AppState.user.lastName = last;
      AppState.user.email = email;
      
      // Update DOM components in sync
      const headerTitle = document.querySelector('.profile-header-details h3');
      if (headerTitle) {
        headerTitle.textContent = `${first} ${last}`.toUpperCase();
      }
      
      const greeting = document.getElementById('topNavGreeting');
      if (greeting) {
        greeting.textContent = `Welcome, ${first} ${last}! 👋`;
      }
      
      const profileName = document.querySelector('.user-details .user-name');
      if (profileName) {
        profileName.textContent = `${first} ${last}`;
      }
      
      const dropdownName = document.querySelector('.profile-dropdown-header .profile-name');
      if (dropdownName) {
        dropdownName.textContent = `${first} ${last}`;
      }
      
      const dropdownEmail = document.querySelector('.profile-dropdown-header .profile-email');
      if (dropdownEmail) {
        dropdownEmail.textContent = email;
      }
      
      showToast('Profile information updated successfully', 'success');
    });
  }

  // Bind avatar photo upload local simulation
  const avatarInput = document.getElementById('avatarUploadInput');
  if (avatarInput) {
    avatarInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const dataUrl = event.target.result;
          
          // Swap all avatar images on the page
          const largeAvatar = document.querySelector('.profile-avatar-large');
          const sidebarAvatar = document.querySelector('.user-avatar-img');
          const smallAvatar = document.querySelector('.avatar-small');
          
          if (largeAvatar) largeAvatar.src = dataUrl;
          if (sidebarAvatar) sidebarAvatar.src = dataUrl;
          if (smallAvatar) smallAvatar.src = dataUrl;
          
          AppState.user.avatar = dataUrl;
          showToast('Profile avatar updated successfully', 'success');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Bind click listener on sidebar profile footer to switch to the profile view
  const sidebarProfile = document.querySelector('.user-profile');
  if (sidebarProfile) {
    sidebarProfile.style.cursor = 'pointer';
    sidebarProfile.addEventListener('click', () => {
      // Hide all views and show profile view
      const viewPanes = document.querySelectorAll('.view-pane');
      viewPanes.forEach(pane => pane.classList.remove('active'));
      
      const profilePane = document.getElementById('view-profile');
      if (profilePane) {
        profilePane.classList.add('active');
      }
      
      // Update sidebar nav active links
      const navItems = document.querySelectorAll('.sidebar-nav li');
      navItems.forEach(item => item.classList.remove('active'));
      
      showToast('Loaded PROFILE view', 'info');
    });
  }
}

/* ==========================================================================
   ApexCharts Config Initializations
   ========================================================================== */

function initAllCharts() {
  // Destroy existing charts to prevent memory leaks or dual overlays
  Object.keys(charts).forEach(key => {
    if (charts[key] && typeof charts[key].destroy === 'function') {
      charts[key].destroy();
    }
  });

  const isDark = !document.body.hasAttribute('data-theme');
  const foreColor = isDark ? '#71717A' : '#52525b';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.05)';

  // Theme overrides configuration helper
  const localThemeBase = {
    chart: {
      fontFamily: 'Inter, sans-serif',
      foreColor: foreColor,
      toolbar: { show: false }
    },
    grid: {
      borderColor: gridColor,
      strokeDashArray: 4
    },
    tooltip: {
      theme: isDark ? 'dark' : 'light',
      style: { fontSize: '12px', fontFamily: 'Inter, sans-serif' }
    }
  };

  // 1. Portfolio Line Chart
  initPortfolioLineChart(localThemeBase);
  
  // 2. Asset Allocation Donut Chart
  initDonutChart();
  
  // 3. Balance Sparkline
  initSparklineChart();
  
  // 4. Spending Radial
  initRadialChart();
  
  // 5. Investment Bar Chart
  initBarChart(localThemeBase);
  
  // 6. Cash Flow Area (Income vs Expenses)
  initIncomeExpenseAreaChart(localThemeBase);
  
  // 7. View Analytics - Extra growth chart
  initAnalyticsGrowthChart(localThemeBase);
}

function initPortfolioLineChart(themeBase) {
  const chartEl = document.querySelector('#portfolioChart');
  if (!chartEl) return;

  const chartData = {
    '1D': [1420000, 1422000, 1421000, 1424000, 1429000, 1427000, 1432000, 1435000, 1439000, 1445000, 1448000, 1452980],
    '1W': [1390000, 1405000, 1412000, 1408000, 1425000, 1440000, 1452980],
    '1M': [1290000, 1340000, 1395000, 1452980],
    '6M': [1180000, 1220000, 1290000, 1350000, 1390000, 1452980],
    '1Y': [1050000, 1080000, 1120000, 1090000, 1150000, 1210000, 1180000, 1220000, 1290000, 1350000, 1390000, 1452980],
    'ALL': [680000, 890000, 1100000, 1280000, 1452980]
  };

  const categories = {
    '1D': Array.from({length: 12}, (_, i) => `${i*2}:00`),
    '1W': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    '1M': ['W1', 'W2', 'W3', 'W4'],
    '6M': ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    '1Y': ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    'ALL': ['2022', '2023', '2024', '2025', '2026']
  };

  const options = {
    ...themeBase,
    chart: {
      ...themeBase.chart,
      type: 'area',
      height: 280,
      zoom: { enabled: false },
      dropShadow: {
        enabled: true,
        blur: 12,
        left: 0,
        top: 4,
        opacity: 0.85,
        color: '#8B5CF6'
      }
    },
    colors: ['#8B5CF6'],
    stroke: { curve: 'smooth', width: 3 },
    dataLabels: { enabled: false },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.01,
        colorStops: [
          [
            { offset: 0, color: '#8B5CF6', opacity: 0.4 },
            { offset: 100, color: '#3B82F6', opacity: 0 }
          ]
        ]
      }
    },
    series: [{ name: 'Growth', data: chartData['1M'] }],
    xaxis: {
      categories: categories['1M'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: themeBase.chart.foreColor, fontWeight: 500 } }
    },
    yaxis: {
      labels: {
        formatter: (val) => `₹${(val / 1000).toFixed(0)}k`,
        style: { colors: themeBase.chart.foreColor, fontWeight: 500 }
      }
    },
    markers: {
      size: 4,
      colors: ['#8B5CF6'],
      strokeColors: '#FFFFFF',
      strokeWidth: 2,
      hover: { size: 6 }
    }
  };

  charts.portfolio = new ApexCharts(chartEl, options);
  charts.portfolio.render();

  // Filters buttons listeners
  const filterButtons = document.querySelectorAll('#portfolioTimeFilters .filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const key = btn.textContent;
      if (chartData[key]) {
        charts.portfolio.updateSeries([{ name: 'Growth', data: chartData[key] }]);
        charts.portfolio.updateOptions({
          xaxis: { categories: categories[key] }
        });
        showToast(`Filtered Portfolio Growth to ${key}`, 'info');
      }
    });
  });
}

function initDonutChart() {
  const chartEl = document.querySelector('#allocationChart');
  const legendEl = document.querySelector('#allocationLegend');
  if (!chartEl) return;

  const allocationData = [
    { label: 'Stocks', value: 55, color: '#8B5CF6' },
    { label: 'Crypto', value: 15, color: '#3B82F6' },
    { label: 'Real Estate', value: 15, color: '#06B6D4' },
    { label: 'Cash & Savings', value: 10, color: '#22C55E' },
    { label: 'Bonds', value: 5, color: '#F59E0B' }
  ];

  const options = {
    chart: {
      type: 'donut',
      height: 220,
      fontFamily: 'Inter, sans-serif',
      dropShadow: {
        enabled: true,
        blur: 10,
        left: 0,
        top: 0,
        opacity: 0.65,
        color: allocationData.map(d => d.color)
      }
    },
    colors: allocationData.map(d => d.color),
    stroke: { show: false },
    dataLabels: { enabled: false },
    legend: { show: false },
    plotOptions: {
      pie: {
        donut: {
          size: '80%',
          labels: {
            show: true,
            name: { show: true, fontSize: '12px', fontWeight: 500, color: '#A1A1AA', offsetY: -4 },
            value: { show: true, fontSize: '20px', fontWeight: 800, color: document.body.hasAttribute('data-theme') ? '#18181b' : '#FFFFFF', offsetY: 8, formatter: (val) => `${val}%` },
            total: { show: true, label: 'Total Assets', color: '#A1A1AA', fontSize: '10px', formatter: () => '100%' }
          }
        }
      }
    },
    series: allocationData.map(d => d.value),
    labels: allocationData.map(d => d.label),
    tooltip: {
      y: { formatter: (val) => `${val}%` }
    }
  };

  charts.allocation = new ApexCharts(chartEl, options);
  charts.allocation.render();

  if (legendEl) {
    legendEl.innerHTML = allocationData.map(item => `
      <div class="legend-item">
        <span class="legend-color" style="background-color: ${item.color}; box-shadow: 0 0 10px ${item.color}, 0 0 20px ${item.color}80;"></span>
        <div class="legend-info">
          <span class="legend-label">${item.label}</span>
          <span class="legend-val" style="text-shadow: 0 0 8px ${item.color}50; color: #FFFFFF;">${item.value}%</span>
        </div>
      </div>
    `).join('');
  }
}

function initSparklineChart() {
  const chartEl = document.querySelector('#balanceSparkline');
  if (!chartEl) return;

  const options = {
    chart: {
      type: 'area',
      width: 130,
      height: 70,
      sparkline: { enabled: true },
      dropShadow: {
        enabled: true,
        blur: 6,
        left: 0,
        top: 2,
        opacity: 0.85,
        color: '#22C55E'
      }
    },
    colors: ['#22C55E'],
    stroke: { curve: 'smooth', width: 2 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.25,
        opacityTo: 0.00,
        stops: [0, 100]
      }
    },
    series: [{
      name: 'Balance',
      data: [1260000, 1264000, 1259000, 1271000, 1268000, 1279000, 1284450]
    }]
  };

  charts.balanceSparkline = new ApexCharts(chartEl, options);
  charts.balanceSparkline.render();
}

function initRadialChart() {
  const chartEl = document.querySelector('#spendingRadialChart');
  if (!chartEl) return;

  const options = {
    chart: {
      type: 'radialBar',
      height: 200,
      sparkline: { enabled: true },
      dropShadow: {
        enabled: true,
        blur: 10,
        left: 0,
        top: 0,
        opacity: 0.85,
        color: '#8B5CF6'
      }
    },
    plotOptions: {
      radialBar: {
        startAngle: -135,
        endAngle: 135,
        hollow: { size: '72%' },
        track: { background: 'rgba(255, 255, 255, 0.04)', strokeWidth: '100%' },
        dataLabels: {
          name: { show: true, color: '#A1A1AA', fontSize: '11px', fontWeight: 600, offsetY: -10 },
          value: { offsetY: 5, fontSize: '22px', fontWeight: 800, color: document.body.hasAttribute('data-theme') ? '#18181b' : '#FFFFFF', formatter: (val) => `${val}%` }
        }
      }
    },
    colors: ['#8B5CF6'],
    series: [74.8],
    labels: ['Spent of Budget'],
    stroke: { lineCap: 'round' }
  };

  charts.spendingRadial = new ApexCharts(chartEl, options);
  charts.spendingRadial.render();
}

function initBarChart(themeBase) {
  const chartEl = document.querySelector('#investmentBarChart');
  if (!chartEl) return;

  const options = {
    ...themeBase,
    chart: {
      ...themeBase.chart,
      type: 'bar',
      height: 220,
      dropShadow: {
        enabled: true,
        blur: 10,
        left: 0,
        top: 0,
        opacity: 0.75,
        color: '#8B5CF6'
      }
    },
    plotOptions: {
      bar: {
        columnWidth: '40%',
        borderRadius: 5,
        borderRadiusApplication: 'end'
      }
    },
    colors: ['#8B5CF6'],
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        opacityFrom: 0.9,
        opacityTo: 0.4,
        colorStops: [
          [
            { offset: 0, color: '#8B5CF6', opacity: 1 },
            { offset: 100, color: '#3B82F6', opacity: 0.4 }
          ]
        ]
      }
    },
    series: [{
      name: 'Performance',
      data: [8.5, 14.2, 5.8, 12.1, 7.3]
    }],
    xaxis: {
      categories: ['Stocks', 'Crypto', 'Mutual Funds', 'Gold', 'ETF'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: themeBase.chart.foreColor, fontWeight: 600 } }
    },
    yaxis: {
      labels: { formatter: (val) => `${val}%`, style: { colors: themeBase.chart.foreColor } }
    }
  };

  charts.investmentBar = new ApexCharts(chartEl, options);
  charts.investmentBar.render();

  // Refresh data click trigger
  const refreshBtn = document.getElementById('refreshInvestmentBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      // Mock reload animation loading state
      refreshBtn.style.transform = 'rotate(360deg)';
      refreshBtn.style.transition = 'transform 0.8s ease';
      
      const newDataset = Array.from({length: 5}, () => parseFloat((Math.random() * 15 + 2).toFixed(1)));
      
      setTimeout(() => {
        charts.investmentBar.updateSeries([{ name: 'Performance', data: newDataset }]);
        refreshBtn.style.transform = 'none';
        refreshBtn.style.transition = 'none';
        showToast('Investment index recalculating completed', 'success');
      }, 800);
    });
  }
}

function initIncomeExpenseAreaChart(themeBase) {
  const chartEl = document.querySelector('#incomeExpenseChart');
  if (!chartEl) return;

  const options = {
    ...themeBase,
    chart: {
      ...themeBase.chart,
      type: 'area',
      height: 220,
      zoom: { enabled: false },
      dropShadow: {
        enabled: true,
        blur: 8,
        left: 0,
        top: 4,
        opacity: 0.45,
        color: ['#3B82F6', '#8B5CF6']
      }
    },
    colors: ['#3B82F6', '#8B5CF6'],
    stroke: { curve: 'smooth', width: 2.5 },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 0.5,
        opacityFrom: 0.15,
        opacityTo: 0.00,
        stops: [0, 100]
      }
    },
    series: [
      { name: 'Income', data: [7800, 8200, 8500, 8900, 8400, 9200] },
      { name: 'Expenses', data: [5400, 5800, 5200, 6400, 6100, 6357] }
    ],
    xaxis: {
      categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: themeBase.chart.foreColor, fontWeight: 500 } }
    },
    yaxis: {
      labels: { formatter: (val) => `₹${(val / 1000).toFixed(1)}k`, style: { colors: themeBase.chart.foreColor } }
    },
    legend: {
      show: true,
      position: 'top',
      horizontalAlign: 'right',
      labels: { colors: document.body.hasAttribute('data-theme') ? '#18181b' : '#FFFFFF' }
    }
  };

  charts.incomeExpense = new ApexCharts(chartEl, options);
  charts.incomeExpense.render();
}

function initAnalyticsGrowthChart(themeBase) {
  const chartEl = document.querySelector('#analyticsGrowthChart');
  if (!chartEl) return;

  const options = {
    ...themeBase,
    chart: {
      ...themeBase.chart,
      type: 'line',
      height: 260,
      dropShadow: {
        enabled: true,
        blur: 8,
        left: 0,
        top: 4,
        opacity: 0.45,
        color: ['#8B5CF6', '#3B82F6']
      }
    },
    colors: ['#8B5CF6', '#3B82F6'],
    stroke: { width: [4, 4], curve: 'smooth' },
    series: [
      { name: 'Current Growth Ratio', data: [22, 28, 38, 35, 45, 56, 61] },
      { name: 'Target Baseline', data: [20, 25, 30, 35, 40, 45, 50] }
    ],
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      axisBorder: { show: false },
      labels: { style: { colors: themeBase.chart.foreColor } }
    },
    yaxis: {
      labels: { style: { colors: themeBase.chart.foreColor } }
    }
  };

  charts.analyticsGrowth = new ApexCharts(chartEl, options);
  charts.analyticsGrowth.render();

  // Risk profile Radial gauge inside Analytics View
  const riskEl = document.querySelector('#riskProfileRadial');
  if (riskEl) {
    const riskOptions = {
      chart: { type: 'radialBar', height: 200 },
      colors: ['#22C55E'],
      series: [42], // Risk Index 42/100 (Safe)
      labels: ['Risk Ratio'],
      plotOptions: {
        radialBar: {
          hollow: { size: '60%' },
          dataLabels: {
            name: { show: true, color: '#A1A1AA', fontSize: '11px' },
            value: { fontSize: '20px', color: document.body.hasAttribute('data-theme') ? '#18181b' : '#FFFFFF' }
          }
        }
      }
    };
    charts.riskRadial = new ApexCharts(riskEl, riskOptions);
    charts.riskRadial.render();
  }
}
