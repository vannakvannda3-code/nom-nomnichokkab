let currentCategory = 'all';

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  const icon = document.getElementById('theme-icon');
  const text = document.getElementById('theme-text');
  if (icon && text) {
    icon.textContent = isDark ? '☀️' : '🌙';
    text.textContent = isDark ? 'ផ្ទាំងភ្លឺ' : 'ផ្ទាំងងឹត';
  }
}

function toggleTheme() {
  const isDark = !document.body.classList.contains('dark-mode');
  applyTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

function loadSavedTheme() {
  applyTheme(localStorage.getItem('theme') === 'dark');
}

function formatKHR(amount) {
  return amount.toLocaleString('en-US') + ' ៛';
}

function formatUSD(amountKHR) {
  return '$' + (amountKHR / EXCHANGE_RATE).toFixed(2);
}

function renderMenu() {
  const container = document.getElementById('menu-container');
  const searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
  const filtered = MENU_ITEMS.filter(item => {
    const matchesCategory =
      currentCategory === 'all' ||
      (currentCategory === 'popular' && item.popular) ||
      item.category === currentCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (!filtered.length) {
    container.innerHTML = '<p class="empty-state">រកមិនឃើញមុខម្ហូបដែលអ្នកស្វែងរកទេ។</p>';
    return;
  }

  container.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div class="menu-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        ${item.popular ? '<span class="popular-tag">ពេញនិយម</span>' : ''}
      </div>
      <div class="menu-info">
        <h4 class="menu-title">${item.name}</h4>
        <p class="menu-desc">${item.desc}</p>
        <div class="menu-footer">
          <span class="price-khr">${formatKHR(item.price)}</span>
          <span class="price-usd">${formatUSD(item.price)}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function selectCategory(category, btnElement) {
  currentCategory = category;
  document.querySelectorAll('.cat-tab').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  renderMenu();
}

function filterMenu() {
  renderMenu();
}

loadSavedTheme();
renderMenu();
