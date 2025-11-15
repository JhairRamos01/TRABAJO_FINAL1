// Crear el header dinámicamente con CSS integrado
document.addEventListener('DOMContentLoaded', function() {
    // Insertar CSS en el head
    const styleHeader = document.createElement('style');
    styleHeader.textContent = `
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #f5f5f5;
        }

        /* Header Styles */
        header {
            background: linear-gradient(135deg, #2855d6 0%, #1e40af 100%);
            color: white;
            padding: 1rem 2rem;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .header-content {
            max-width: 1400px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1.5rem;
            font-weight: bold;
            cursor: pointer;
            text-decoration: none;
            color: white;
        }

        .logo i {
            font-size: 2rem;
        }

        nav {
            display: flex;
            gap: 2rem;
            align-items: center;
        }

        nav a {
            color: white;
            text-decoration: none;
            padding: 0.5rem 1rem;
            border-radius: 8px;
            transition: all 0.3s ease;
            font-weight: 500;
        }

        nav a:hover {
            background: rgba(255,255,255,0.2);
            transform: translateY(-2px);
        }

        .cart-btn {
            background: white !important;
            color: #2855d6 !important;
            padding: 0.6rem 1.2rem !important;
            border-radius: 25px !important;
            font-weight: bold;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
            cursor: pointer;
            border: none;
        }

        .cart-btn:hover {
            transform: translateY(-3px) !important;
            box-shadow: 0 6px 12px rgba(0,0,0,0.15);
        }

        .cart-count {
            background: #ef4444;
            color: white;
            border-radius: 50%;
            padding: 0.2rem 0.5rem;
            font-size: 0.85rem;
            min-width: 20px;
            text-align: center;
        }

        .hamburger {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
            padding: 5px;
        }

        .hamburger span {
            width: 25px;
            height: 3px;
            background: white;
            border-radius: 3px;
            transition: all 0.3s ease;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 768px) {
            .hamburger {
                display: flex;
            }

            nav {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: #1e40af;
                flex-direction: column;
                padding: 1rem;
                gap: 0;
            }

            nav.active {
                display: flex;
            }

            nav a {
                width: 100%;
                padding: 1rem;
                border-bottom: 1px solid rgba(255,255,255,0.1);
            }
        }
    `;
    document.head.appendChild(styleHeader);
    
    const headerHTML = `
        <header>
            <div class="header-content">
                <a href="index.html" class="logo">
                    <i class="fas fa-gamepad"></i>
                    <span>VideoGamesMVP</span>
                </a>
                <div class="hamburger" onclick="toggleMenu()">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <nav id="mainNav">
                    <a href="index.html">Novedades</a>
                    <a href="PS5.html">PS5</a>
                    <a href="PS4.html">PS4</a>
                    <a href="Nintendo.html">Nintendo Switch</a>
                    <a href="Juegos.html">Juegos</a>
                    <a href="contacto.html">Contacto</a>
                    <button class="cart-btn" onclick="openCartModal()">
                        <i class="fas fa-shopping-cart"></i>
                        <span class="cart-count" id="cartCount">0</span>
                    </button>
                </nav>
            </div>
        </header>
    `;
    
    document.getElementById('header').innerHTML = headerHTML;
});

function toggleMenu() {
    const nav = document.getElementById('mainNav');
    const hamburger = document.querySelector('.hamburger');
    nav.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function openCartModal() {
    // Esta función será llamada desde React
    if (typeof window.openCart === 'function') {
        window.openCart();
    }
}