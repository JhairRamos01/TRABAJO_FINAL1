const NOVEDADES_URL = "data/novedades.json";

function ProductCard({ product, onAddToCart }) {
  return React.createElement(
    'div',
    { className: "bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden group" },
    React.createElement(
      'div',
      { className: "relative overflow-hidden", style: { height: '400px' } },
      React.createElement('img', {
        src: product.image,
        alt: product.name,
        className: "w-full h-full object-contain bg-gray-100 group-hover:scale-110 transition-transform duration-300",
        style: { padding: '10px' }
      }),
      React.createElement('div', {
        className: "absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"
      })
    ),
    React.createElement(
      'div',
      { className: "p-6" },
      React.createElement('h3', {
        className: "text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors min-h-[3.5rem]"
      }, product.name),
      React.createElement(
        'div',
        { className: "flex items-center justify-between mb-4" },
        React.createElement('span', {
          className: "text-3xl font-bold text-blue-600"
        }, `S/ ${product.price.toFixed(2)}`)
      ),
      React.createElement(
        'button',
        {
          onClick: () => onAddToCart(product),
          className: "w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
        },
        React.createElement('i', { className: "fas fa-cart-plus" }),
        ' Agregar al Carrito'
      )
    )
  );
}

function ProductGrid({ products, onAddToCart }) {
  return React.createElement(
    'div',
    { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6" },
    products.map((product) =>
      React.createElement(ProductCard, {
        key: product.id,
        product: product,
        onAddToCart: onAddToCart
      })
    )
  );
}

function CartModal({ cart, isOpen, onClose, onUpdateQuantity, onRemove, onCheckout }) {
  if (!isOpen) return null;

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return React.createElement(
    'div',
    {
      className: "fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4",
      onClick: onClose
    },
    React.createElement(
      'div',
      {
        className: "bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl",
        onClick: (e) => e.stopPropagation()
      },
      React.createElement(
        'div',
        { className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex items-center justify-between" },
        React.createElement(
          'div',
          { className: "flex items-center gap-3" },
          React.createElement('i', { className: "fas fa-shopping-cart text-2xl" }),
          React.createElement('h2', { className: "text-2xl font-bold" }, 'Mi Carrito'),
          totalItems > 0 && React.createElement(
            'span',
            { className: "bg-white text-blue-600 rounded-full px-3 py-1 text-sm font-bold" },
            totalItems
          )
        ),
        React.createElement(
          'button',
          {
            onClick: onClose,
            className: "text-white hover:text-red-300 transition-colors text-2xl"
          },
          React.createElement('i', { className: "fas fa-times" })
        )
      ),
      React.createElement(
        'div',
        { className: "overflow-y-auto max-h-[50vh] p-6" },
        cart.length === 0
          ? React.createElement(
              'div',
              { className: "text-center py-12" },
              React.createElement('i', { className: "fas fa-shopping-basket text-6xl text-gray-300 mb-4" }),
              React.createElement('p', { className: "text-gray-500 text-lg" }, 'Tu carrito está vacío')
            )
          : React.createElement(
              'div',
              { className: "space-y-4" },
              cart.map((item) =>
                React.createElement(
                  'div',
                  {
                    key: item.id,
                    className: "flex gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                  },
                  React.createElement('img', {
                    src: item.image,
                    alt: item.name,
                    className: "w-24 h-24 object-contain bg-white rounded-lg border border-gray-200"
                  }),
                  React.createElement(
                    'div',
                    { className: "flex-1" },
                    React.createElement('h3', { className: "font-bold text-gray-900 mb-2" }, item.name),
                    React.createElement('p', { className: "text-blue-600 font-bold text-lg mb-2" }, `S/ ${item.price.toFixed(2)}`),
                    React.createElement(
                      'div',
                      { className: "flex items-center gap-3" },
                      React.createElement(
                        'button',
                        {
                          onClick: () => onUpdateQuantity(item.id, -1),
                          className: "bg-blue-600 hover:bg-blue-700 text-white w-8 h-8 rounded-full transition-all"
                        },
                        '-'
                      ),
                      React.createElement('span', { className: "font-bold text-gray-900 min-w-[30px] text-center" }, item.quantity),
                      React.createElement(
                        'button',
                        {
                          onClick: () => onUpdateQuantity(item.id, 1),
                          className: "bg-blue-600 hover:bg-blue-700 text-white w-8 h-8 rounded-full transition-all"
                        },
                        '+'
                      )
                    )
                  ),
                  React.createElement(
                    'button',
                    {
                      onClick: () => onRemove(item.id),
                      className: "bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all h-fit"
                    },
                    React.createElement('i', { className: "fas fa-trash" })
                  )
                )
              )
            )
      ),
      cart.length > 0 && React.createElement(
        'div',
        { className: "border-t-2 border-blue-600 p-6 bg-gray-50" },
        React.createElement(
          'div',
          { className: "flex justify-between items-center mb-4" },
          React.createElement('span', { className: "text-xl font-bold text-gray-900" }, 'Total:'),
          React.createElement('span', { className: "text-3xl font-bold text-blue-600" }, `S/ ${total.toFixed(2)}`)
        ),
        React.createElement(
          'button',
          {
            onClick: onCheckout,
            className: "w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-4 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 text-lg"
          },
          React.createElement('i', { className: "fas fa-credit-card" }),
          ' Proceder al Pago'
        )
      )
    )
  );
}

function Notification({ message, show }) {
  if (!show) return null;

  return React.createElement(
    'div',
    { className: "fixed top-24 right-6 bg-green-500 text-white px-6 py-4 rounded-xl shadow-2xl z-[9999] flex items-center gap-3" },
    React.createElement('i', { className: "fas fa-check-circle text-2xl" }),
    React.createElement('span', { className: "font-semibold" }, message)
  );
}

function OrderConfirmation({ orderNumber, total, onClose }) {
  return React.createElement(
    'div',
    { className: "fixed inset-0 bg-black/70 z-[9999] flex items-center justify-center p-4" },
    React.createElement(
      'div',
      { className: "bg-white rounded-3xl max-w-2xl w-full p-8" },
      React.createElement(
        'div',
        { className: "text-center py-8" },
        React.createElement('i', { className: "fas fa-check-circle text-green-500 text-7xl mb-4" }),
        React.createElement('h2', { className: "text-3xl font-bold text-gray-900 mb-2" }, '¡Orden Confirmada!'),
        React.createElement('p', { className: "text-gray-600 text-lg mb-6" }, 'Gracias por tu compra'),
        React.createElement(
          'div',
          { className: "bg-blue-50 rounded-xl p-6 mb-6" },
          React.createElement('p', { className: "text-sm text-gray-600 mb-2" }, 'Número de orden:'),
          React.createElement('p', { className: "text-2xl font-bold text-blue-600 mb-4" }, orderNumber),
          React.createElement('p', { className: "text-3xl font-bold text-gray-900" }, `S/ ${total.toFixed(2)}`)
        ),
        React.createElement('p', { className: "text-gray-500 mb-6" }, 'Recibirás un correo de confirmación en breve'),
        React.createElement(
          'button',
          {
            onClick: onClose,
            className: "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-full transition-all duration-300"
          },
          'Continuar Comprando'
        )
      )
    )
  );
}

function App() {
  const [products, setProducts] = React.useState([]);
  const [cart, setCart] = React.useState([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);
  const [notification, setNotification] = React.useState({ show: false, message: '' });
  const [showOrderConfirmation, setShowOrderConfirmation] = React.useState(false);
  const [orderInfo, setOrderInfo] = React.useState({ number: '', total: 0 });

  React.useEffect(() => {
    fetch(NOVEDADES_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);
      });
  }, []);

  React.useEffect(() => {
    const loadCart = () => {
      if (window.CartManager) {
        const savedCart = window.CartManager.getCart();
        setCart(savedCart);
      }
    };
    loadCart();
    const timer = setTimeout(loadCart, 100);
    return () => clearTimeout(timer);
  }, []);

  React.useEffect(() => {
    const handleCartUpdate = () => {
      if (window.CartManager) {
        setCart(window.CartManager.getCart());
      }
    };
    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  React.useEffect(() => {
    window.openCart = () => setIsCartOpen(true);
    window.updateReactCart = (newCart) => setCart(newCart);
  }, []);

  const addToCart = (product) => {
    if (window.CartManager) {
      const updatedCart = window.CartManager.addToCart(product);
      setCart(updatedCart);
    }
    setNotification({ show: true, message: 'Producto agregado al carrito' });
    setTimeout(() => setNotification({ show: false, message: '' }), 2000);
  };

  const updateQuantity = (productId, change) => {
    if (window.CartManager) {
      const updatedCart = window.CartManager.updateQuantity(productId, change);
      setCart(updatedCart);
    }
  };

  const removeFromCart = (productId) => {
    if (window.CartManager) {
      const updatedCart = window.CartManager.removeFromCart(productId);
      setCart(updatedCart);
    }
  };

  const handleCheckout = () => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderNumber = 'ORD-' + Date.now();
    setOrderInfo({ number: orderNumber, total });
    setShowOrderConfirmation(true);
    if (window.CartManager) {
      window.CartManager.clearCart();
    }
    setCart([]);
  };

  const closeOrderConfirmation = () => {
    setShowOrderConfirmation(false);
    setIsCartOpen(false);
  };

  return React.createElement(
    'div',
    { className: "min-h-screen bg-gray-50" },
    React.createElement(
      'div',
      { className: "container mx-auto py-8" },
      React.createElement('h1', {
        className: "text-4xl font-bold text-center text-gray-900 mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
      }, 'Novedades en Videojuegos'),
      React.createElement(ProductGrid, { products: products, onAddToCart: addToCart })
    ),
    React.createElement(CartModal, {
      cart: cart,
      isOpen: isCartOpen,
      onClose: () => setIsCartOpen(false),
      onUpdateQuantity: updateQuantity,
      onRemove: removeFromCart,
      onCheckout: handleCheckout
    }),
    showOrderConfirmation && React.createElement(OrderConfirmation, {
      orderNumber: orderInfo.number,
      total: orderInfo.total,
      onClose: closeOrderConfirmation
    }),
    React.createElement(Notification, { message: notification.message, show: notification.show })
  );
}

ReactDOM.render(React.createElement(App), document.getElementById('root'));