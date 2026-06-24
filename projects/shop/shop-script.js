const PRODUCTS = [
    { id:1, name:'Motion Tee', cat:'apparel', price:28, grad:'linear-gradient(135deg,#FF4D6D,#FF8FA3)', icon:'shirt' },
    { id:2, name:'Flex Hoodie', cat:'apparel', price:54, grad:'linear-gradient(135deg,#6C5CE7,#A29BFE)', icon:'shirt' },
    { id:3, name:'Trail Runner', cat:'footwear', price:89, grad:'linear-gradient(135deg,#14141B,#3A3A48)', icon:'shoe' },
    { id:4, name:'Studio Slide', cat:'footwear', price:42, grad:'linear-gradient(135deg,#00C2A8,#5EEAD4)', icon:'shoe' },
    { id:5, name:'Performance Cap', cat:'accessories', price:22, grad:'linear-gradient(135deg,#FFC94D,#FFE08A)', icon:'cap' },
    { id:6, name:'Carry Tote', cat:'accessories', price:35, grad:'linear-gradient(135deg,#FF8A5C,#FFC2A1)', icon:'bag' },
    { id:7, name:'Core Leggings', cat:'apparel', price:46, grad:'linear-gradient(135deg,#3A3AFF,#8B8BFF)', icon:'shirt' },
    { id:8, name:'Trainer Low', cat:'footwear', price:76, grad:'linear-gradient(135deg,#FF4D6D,#6C5CE7)', icon:'shoe' },
  ];
  
  const ICONS = {
    shirt:'<path d="M16 4l-4 2-4-2-4 4 2 3h2v9h8v-9h2l2-3z"/>',
    shoe:'<path d="M3 18c0-2 1-3 3-4l8-4c1.5-.7 3-1 4.5-1 1.8 0 3.5 1 3.5 3v5a2 2 0 01-2 2H4a2 2 0 01-1-2z"/><path d="M3 14v4"/>',
    cap:'<path d="M4 13c0-4 4-7 8-7s8 3 8 7H4z"/><path d="M4 13c-1.5 0-2.5 1-2.5 2H6"/>',
    bag:'<path d="M6 7h12l1.5 13h-15z"/><path d="M9 7a3 3 0 016 0"/>'
  };
  
  let cart = [];
  
  function renderProducts(filter){
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    PRODUCTS.filter(p => filter === 'all' || p.cat === filter).forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-thumb" style="background:${p.grad}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${ICONS[p.icon]}</svg>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.cat}</span>
          <h3>${p.name}</h3>
          <div class="product-row">
            <span class="price">€${p.price}</span>
            <button class="add-btn" data-id="${p.id}" aria-label="Add ${p.name} to cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>`;
      grid.appendChild(card);
    });
  
    grid.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => addToCart(parseInt(btn.dataset.id)));
    });
  }
  
  function addToCart(id){
    const product = PRODUCTS.find(p => p.id === id);
    const existing = cart.find(c => c.id === id);
    if(existing){ existing.qty++; } else { cart.push({ ...product, qty:1 }); }
    renderCart();
    openCart();
  }
  
  function changeQty(id, delta){
    const item = cart.find(c => c.id === id);
    if(!item) return;
    item.qty += delta;
    if(item.qty <= 0) cart = cart.filter(c => c.id !== id);
    renderCart();
  }
  
  function renderCart(){
    const container = document.getElementById('cartItems');
    const countEl = document.getElementById('cartCount');
    const subtotalEl = document.getElementById('subtotal');
  
    const totalQty = cart.reduce((s,c) => s + c.qty, 0);
    countEl.textContent = totalQty;
  
    if(cart.length === 0){
      container.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Add something from the collection.</div>';
      subtotalEl.textContent = '€0';
      return;
    }
  
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-thumb" style="background:${item.grad}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${ICONS[item.icon]}</svg>
        </div>
        <div class="cart-info">
          <h4>${item.name}</h4>
          <div class="qty-controls">
            <button data-action="dec" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button data-action="inc" data-id="${item.id}">+</button>
            <span style="margin-left:8px; color:#5C5C6B;">€${item.price * item.qty}</span>
          </div>
        </div>
      </div>
    `).join('');
  
    container.querySelectorAll('button[data-action]').forEach(btn => {
      const id = parseInt(btn.dataset.id);
      const delta = btn.dataset.action === 'inc' ? 1 : -1;
      btn.addEventListener('click', () => changeQty(id, delta));
    });
  
    const subtotal = cart.reduce((s,c) => s + c.price * c.qty, 0);
    subtotalEl.textContent = `€${subtotal}`;
  }
  
  function openCart(){
    document.getElementById('cartDrawer').classList.add('open');
    document.getElementById('overlay').classList.add('show');
  }
  function closeCartFn(){
    document.getElementById('cartDrawer').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
  }
  
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCartFn);
  document.getElementById('overlay').addEventListener('click', closeCartFn);
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if(cart.length === 0) return;
    alert('This is a demo storefront — checkout is not connected to real payment processing.');
  });
  
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.filter);
    });
  });
  
  renderProducts('all');
  renderCart();