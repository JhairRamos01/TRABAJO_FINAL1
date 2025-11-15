// Sistema de carrito global con localStorage y sincronización
const CartManager = {
    STORAGE_KEY: 'videogames_cart',
    
    // Obtener el carrito del localStorage
    getCart: function() {
        try {
            const cart = localStorage.getItem(this.STORAGE_KEY);
            return cart ? JSON.parse(cart) : [];
        } catch (error) {
            console.error('Error al obtener el carrito:', error);
            return [];
        }
    },

    // Guardar el carrito en localStorage
    saveCart: function(cart) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
            this.updateAllCartCounts();
            this.broadcastCartUpdate();
        } catch (error) {
            console.error('Error al guardar el carrito:', error);
        }
    },

    // Agregar producto al carrito
    addToCart: function(product) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        this.saveCart(cart);
        return cart;
    },

    // Actualizar cantidad
    updateQuantity: function(productId, change) {
        let cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== productId);
            }
            
            this.saveCart(cart);
        }
        return cart;
    },

    // Eliminar producto
    removeFromCart: function(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this.saveCart(cart);
        return cart;
    },

    // Limpiar carrito
    clearCart: function() {
        localStorage.removeItem(this.STORAGE_KEY);
        this.updateAllCartCounts();
        this.broadcastCartUpdate();
    },

    // Obtener total de items
    getTotalItems: function() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    // Obtener total en dinero
    getTotalAmount: function() {
        const cart = this.getCart();
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    // Actualizar todos los contadores de carrito en la página
    updateAllCartCounts: function() {
        const totalItems = this.getTotalItems();
        const cartCounts = document.querySelectorAll('#cartCount, .cart-count');
        cartCounts.forEach(el => {
            if (el) el.textContent = totalItems;
        });
    },

    // Broadcast actualización del carrito
    broadcastCartUpdate: function() {
        const cart = this.getCart();
        
        // Notificar a React
        if (window.updateReactCart) {
            window.updateReactCart(cart);
        }
        
        // Crear evento personalizado
        const event = new CustomEvent('cartUpdated', { 
            detail: { cart: cart, totalItems: this.getTotalItems() } 
        });
        window.dispatchEvent(event);
    },

    // Inicializar listeners
    init: function() {
        // Actualizar contador al cargar
        this.updateAllCartCounts();
        
        // Escuchar cambios en localStorage de otras pestañas
        window.addEventListener('storage', (e) => {
            if (e.key === this.STORAGE_KEY) {
                this.updateAllCartCounts();
                this.broadcastCartUpdate();
            }
        });

        // Escuchar evento personalizado de actualización
        window.addEventListener('cartUpdated', () => {
            this.updateAllCartCounts();
        });

        // Actualizar contador periódicamente
        setInterval(() => {
            this.updateAllCartCounts();
        }, 500);

        console.log('CartManager inicializado - Items en carrito:', this.getTotalItems());
    }
};

// Exponer funciones globalmente
window.CartManager = CartManager;
window.getCart = () => CartManager.getCart();
window.addToCart = (product) => CartManager.addToCart(product);
window.updateQuantity = (productId, change) => CartManager.updateQuantity(productId, change);
window.removeFromCart = (productId) => CartManager.removeFromCart(productId);

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CartManager.init());
} else {
    CartManager.init();
}