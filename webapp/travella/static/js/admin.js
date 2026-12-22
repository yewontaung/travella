document.addEventListener('DOMContentLoaded', function () {
  const sidebar = document.getElementById('sidebar');
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  const mobileToggleBtn = document.getElementById('sidebarMobileToggle');
  const mobileCloseBtn = document.getElementById('sidebarCloseBtn');
  const backdrop = document.getElementById('sidebarBackdrop');

  const STORAGE_KEY = 'travella_admin_sidebar_collapsed';
  const DESKTOP_BREAKPOINT = 992;

  function applyDesktopCollapseState(collapsed) {
    if (!sidebar) return;
    if (window.innerWidth >= DESKTOP_BREAKPOINT) {
      sidebar.classList.toggle('collapsed', collapsed);
      if (collapseBtn) {
        collapseBtn.setAttribute('aria-expanded', String(!collapsed));
        collapseBtn.setAttribute('title', collapsed ? 'Expand sidebar' : 'Collapse sidebar');
        const icon = collapseBtn.querySelector('i');
        if (icon) {
          icon.className = collapsed ? 'bi bi-layout-sidebar' : 'bi bi-layout-sidebar-inset';
        }
      }
    } else {
      sidebar.classList.remove('collapsed');
    }
  }

  function openMobileDrawer() {
    if (!sidebar) return;
    sidebar.classList.add('mobile-open');
    if (backdrop) backdrop.classList.add('show');
    if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (!sidebar) return;
    sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('show');
    if (mobileToggleBtn) mobileToggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // Restore saved desktop collapse preference
  let isCollapsed = localStorage.getItem(STORAGE_KEY) === 'true';
  applyDesktopCollapseState(isCollapsed);

  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      isCollapsed = !isCollapsed;
      localStorage.setItem(STORAGE_KEY, String(isCollapsed));
      applyDesktopCollapseState(isCollapsed);
    });
  }

  if (mobileToggleBtn) {
    mobileToggleBtn.addEventListener('click', openMobileDrawer);
  }

  if (mobileCloseBtn) {
    mobileCloseBtn.addEventListener('click', closeMobileDrawer);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMobileDrawer);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('mobile-open')) {
      closeMobileDrawer();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth >= DESKTOP_BREAKPOINT) {
      closeMobileDrawer();
      applyDesktopCollapseState(isCollapsed);
    } else {
      sidebar && sidebar.classList.remove('collapsed');
    }
  });

  // --- Revenue Chart (Line) ---
  const ctx = document.getElementById('revenueChart');
  const revenueDataEl = document.getElementById('revenue-chart-data');
  if (ctx && revenueDataEl && typeof Chart !== 'undefined') {
    const revenueData = JSON.parse(revenueDataEl.textContent);

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: revenueData.labels,
        datasets: [{
          label: 'Revenue',
          data: revenueData.revenues,
          borderColor: '#4361ee',
          backgroundColor: 'rgba(67, 97, 238, 0.1)',
          fill: true,
          tension: 0.3,
          pointBackgroundColor: '#4361ee',
          pointRadius: 4,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { mode: 'index', intersect: false }
        },
        scales: {
          y: { beginAtZero: true, grid: { drawBorder: false } },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // --- Bar Chart ---
  const barCanvas = document.getElementById('barChart');
  const monthlyDataEl = document.getElementById('monthly-bookings-data');
  if (barCanvas && monthlyDataEl && typeof Chart !== 'undefined') {
    const barCtx = barCanvas.getContext('2d');
    const monthlyBookingsData = JSON.parse(monthlyDataEl.textContent);

    const monthlyLabels = monthlyBookingsData.monthly_bookings_labels;
    const monthlyCounts = monthlyBookingsData.monthly_bookings_counts;

    const backgroundColors = [
      'rgba(67, 97, 238, 0.8)',
      'rgba(42, 157, 143, 0.8)',
      'rgba(233, 196, 106, 0.8)',
      'rgba(231, 111, 81, 0.8)',
      'rgba(156, 82, 230, 0.8)',
      'rgba(255, 159, 64, 0.8)'
    ];

    new Chart(barCtx, {
      type: 'bar',
      data: {
        labels: monthlyLabels,
        datasets: [{
          label: 'Number of Bookings',
          data: monthlyCounts,
          backgroundColor: backgroundColors,
          borderColor: backgroundColors.map(color => color.replace('0.8', '1')),
          borderWidth: 1,
          borderRadius: 6,
          hoverBackgroundColor: backgroundColors.map(color => color.replace('0.8', '0.9'))
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: {
            beginAtZero: true,
            title: { display: true, text: 'Number of Bookings' },
            grid: { drawBorder: false }
          },
          y: { grid: { display: false } }
        },
        plugins: { legend: { display: false } }
      }
    });
  }
});
