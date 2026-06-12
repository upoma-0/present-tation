let cart = JSON.parse(localStorage.getItem('cart')) || [];

    function updateCart() {
      document.getElementById('cartCount').textContent = cart.length;
      localStorage.setItem('cart', JSON.stringify(cart));
    }

    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = parseInt(btn.dataset.price);
        cart.push({name, price});
        updateCart();
        btn.textContent = 'Added!';
        btn.style.background = '#10b981';
        setTimeout(() => {
          btn.textContent = 'Add to Cart';
          btn.style.background = '#f97316';
        }, 1500);
      });
    });

    // Cart modal
    document.getElementById('cartIcon').addEventListener('click', () => {
      document.getElementById('cartModal').classList.remove('hidden');
      updateCartDisplay();
    });

    document.getElementById('closeCart').addEventListener('click', () => {
      document.getElementById('cartModal').classList.add('hidden');
    });

    function updateCartDisplay() {
      const cartItems = document.getElementById('cartItems');
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      
      if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Cart is empty</p>';
      } else {
        cartItems.innerHTML = cart.map((item, index) => `
          <div class="flex justify-between items-center p-4 border-b">
            <span>${item.name}</span>
            <div class="text-right">
              <span class="font-bold">৳${item.price}</span>
              <button onclick="removeFromCart(${index})" class="ml-4 text-red-500 hover:text-red-700">Remove</button>
            </div>
          </div>
        `).join('');
      }
      
      document.getElementById('cartTotal').textContent = `৳${total}`;
    }

    function removeFromCart(index) {
      cart.splice(index, 1);
      updateCart();
      updateCartDisplay();
    }

    // Category filter
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active', 'bg-orange-500', 'text-white'));
        btn.classList.add('active', 'bg-orange-500', 'text-white');
        
        const category = btn.textContent.toLowerCase();
        document.querySelectorAll('.product-card').forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Search functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      document.querySelectorAll('.product-card').forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = name.includes(query) ? 'block' : 'none';
      });
    });

    updateCart();