const ADMIN_PASSWORD = 'admin123'; // Şifreyi buradan değiştir

async function login() {
  const password = document.getElementById('admin-password').value;
  if (password === ADMIN_PASSWORD) {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('admin-content').style.display = 'block';
    fetchCategories();
    fetchProducts();
  } else {
    alert('Yanlış şifre!');
  }
}

async function fetchCategories() {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbzJ3negHy9664YfZWSKT8bQCredgGlzukI1QTVs8NePIw_rWsayUdOS3nP4RVolSN2Bmw/exec');
    const data = await response.json();
    const categories = [...new Set(data.products.map(p => p.category))];
    const select = document.getElementById('product-category');
    select.innerHTML = '<option value="" disabled selected>Kategori seçin</option>' + 
      categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
  } catch (error) {
    console.error('Kategori hatası:', error);
  }
}

async function fetchProducts() {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbzJ3negHy9664YfZWSKT8bQCredgGlzukI1QTVs8NePIw_rWsayUdOS3nP4RVolSN2Bmw/exec');
    const data = await response.json();
    const list = document.getElementById('product-list');
    list.innerHTML = data.products.map(p => `
      <li class="list-group-item">
        ${p.name} - ${p.price} TL (${p.category})
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.id})">Sil</button>
      </li>
    `).join('');
  } catch (error) {
    console.error('Ürün hatası:', error);
  }
}

document.getElementById('product-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const product = {
    action: 'add',
    password: ADMIN_PASSWORD,
    name: document.getElementById('product-name').value,
    description: document.getElementById('product-desc').value,
    price: document.getElementById('product-price').value,
    category: document.getElementById('product-category').value,
    image: document.getElementById('product-image').value || ''
  };

  try {
    await fetch('https://script.google.com/macros/s/AKfycbzJ3negHy9664YfZWSKT8bQCredgGlzukI1QTVs8NePIw_rWsayUdOS3nP4RVolSN2Bmw/exec', {
      method: 'POST',
      body: JSON.stringify(product),
      headers: { 'Content-Type': 'application/json' }
    });
    fetchProducts();
    document.getElementById('product-form').reset();
    alert('Ürün eklendi!');
  } catch (error) {
    console.error('Ekleme hatası:', error);
    alert('Ürün eklenemedi.');
  }
});

async function deleteProduct(id) {
  try {
    await fetch('https://script.google.com/macros/s/AKfycbzJ3negHy9664YfZWSKT8bQCredgGlzukI1QTVs8NePIw_rWsayUdOS3nP4RVolSN2Bmw/exec', {
      method: 'POST',
      body: JSON.stringify({ action: 'delete', id, password: ADMIN_PASSWORD }),
      headers: { 'Content-Type': 'application/json' }
    });
    fetchProducts();
    alert('Ürün silindi!');
  } catch (error) {
    console.error('Silme hatası:', error);
    alert('Ürün silinemedi.');
  }
}