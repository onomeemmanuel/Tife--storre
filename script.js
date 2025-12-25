document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const loginModal = document.getElementById('loginModal');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginError = document.getElementById('loginError');

  const isLoggedIn = sessionStorage.getItem('loggedIn') === 'true';

  // If we're on the login page
  if (loginForm) {
    if (isLoggedIn) {
      window.location.href = 'index.html';
      return;
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();

      if (!username || !password) {
        loginError.textContent = 'Username and password are required.';
        return;
      }
      if (username.length < 3) {
        loginError.textContent = 'Username must be at least 3 characters.';
        return;
      }
      if (password.length < 4) {
        loginError.textContent = 'Password must be at least 4 characters.';
        return;
      }

      loginError.textContent = '';
      sessionStorage.setItem('loggedIn', 'true');
      window.location.href = 'index.html';
    });

    if (loginModal) loginModal.style.display = 'flex';
    return;
  }

  // If not on login page, require login
  if (!isLoggedIn) {
    window.location.href = 'login.html';
    return;
  }

  // On protected pages: setup logout
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      sessionStorage.removeItem('loggedIn');
      window.location.href = 'login.html';
    });
  }

  // Show accessories when nav link clicked
  const navAccessories = document.getElementById('nav-accessories');
  const accessoriesSection = document.getElementById('accessories');
  if (navAccessories && accessoriesSection) {
    navAccessories.addEventListener('click', (e) => {
      e.preventDefault();
      // reveal accessories
      accessoriesSection.classList.remove('accessories-hidden');
      accessoriesSection.classList.add('accessories-visible');
      accessoriesSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Add-to-cart handlers + cart counter update
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const productName = card ? (card.querySelector('h3') || {}).textContent : 'Product';
      alert(`${productName} added to cart!`);
      const cartCountEl = document.getElementById('cartCount');
      if (cartCountEl) {
        const current = parseInt(cartCountEl.textContent, 10) || 0;
        cartCountEl.textContent = current + 1;
      }
    });
  });
});

// helper funcs (optional)
function postData(url, data) {
  return fetch(url, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  }).then(res => {
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json().catch(() => ({}));
  });
}
function fetchData(url) {
  return fetch(url).then(res => {
    if (!res.ok) throw new Error('Network response was not ok');
    return res.json();
  });
}