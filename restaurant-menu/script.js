async function fetchMenu() {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbzJ3negHy9664YfZWSKT8bQCredgGlzukI1QTVs8NePIw_rWsayUdOS3nP4RVolSN2Bmw/exec');
    const data = await response.json();
    const menuDiv = document.getElementById('menu');
    const categories = [...new Set(data.products.map(p => p.category))];

    menuDiv.innerHTML = ''; // Clear previous content
    categories.forEach(category => {
      const categoryDiv = document.createElement('div');
      categoryDiv.className = 'category';
      categoryDiv.innerHTML = `<h2>${category}</h2>`;
      const row = document.createElement('div');
      row.className = 'row';

      data.products.filter(p => p.category === category).forEach(product => {
        row.innerHTML += `
          <div class="col-12 col-sm-6 col-md-4 mb-3">
            <div class="card">
              ${product.image ? `<img src="${product.image}" class="card-img-top" alt="${product.name}">` : ''}
              <div class="card-body">
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text">${product.description || ''} - ${product.price} TL</p>
              </div>
            </div>
          </div>
        `;
      });

      categoryDiv.appendChild(row);
      menuDiv.appendChild(categoryDiv);
    });
  } catch (error) {
    console.error('Hata:', error);
    document.getElementById('menu').innerHTML = '<p>Menü yüklenemedi. Lütfen daha sonra tekrar deneyin.</p>';
  }
}

fetchMenu();