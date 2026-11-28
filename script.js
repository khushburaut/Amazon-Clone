
* {
    margin: 0;
    font-family: Arial;
    box-sizing: border-box;
}

.navbar {
    min-height: 60px;
    background-color: black;
    color: white;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    gap: 8px;
}

.nav-logo {
    height: 50px;
    width: 100px;
}

.logo {
    background-image: url("amazon_logo.png");
    background-size: cover;
    background-position: center;
    height: 50px;
    width: 100%;
}

.border {
    border: 1.5px solid transparent;
}

.border:hover {
    border: 1.5px solid white;
}

/* Address */
.add-first {
    color: #cccccc;
    font-size: 0.85rem;
}

.add-second {
    font-size: 1rem;
    margin-left: 3px;
}

.add-icon {
    display: flex;
    align-items: center;
}

/* Search */
.nav-search {
    display: flex;
    justify-content: space-evenly;
    width: 620px;
    height: 40px;
    border-radius: 4px;
    border: 2px solid transparent;
}

.search-select {
    background-color: #f3f3f3;
    width: 50px;
    text-align: left;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border: none;
}

.search-input {
    width: 100%;
    min-width: 0;
    font-size: 1rem;
    border: none;
    padding-left: 8px;
}

.search-icon {
    width: 45px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.2rem;
    background-color: #febd68;
    border-top-right-radius: 4px;
    border-bottom-right-radius: 4px;
    color: #0f1111;
}

.nav-search:hover {
    border: 2px solid orange;
}

/* Sign in and Returns */
span {
    font-size: 0.7rem;
}

.nav-second {
    font-size: 0.85rem;
    font-weight: 700;
}

/* Language */
.nav-language img {
    width: 20px;
    height: 15px;
    object-fit: cover;
    vertical-align: middle;
    margin-right: 3px;
}

/* Cart in navbar */
.nav-cart {
    color: white;
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 700;
    padding: 5px;
}

.nav-cart i {
    font-size: 30px;
    vertical-align: middle;
}

#nav-cart-count {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    background-color: #febd68;
    color: #111;
    border-radius: 50%;
    min-width: 19px;
    height: 19px;
    font-size: 12px;
    margin-left: 3px;
}

/* Panel */
.panel {
    height: 35px;
    background-color: #222f3d;
    display: flex;
    color: white;
    align-items: center;
    justify-content: space-evenly;
}

.panel-ops p {
    display: inline;
    margin-left: 15px;
}

.panel-ops {
    width: 70%;
    font-size: 0.85rem;
}

.panel-deals {
    font-size: 0.9rem;
    font-weight: 700;
}

/* Hero Section */
.hero-section {
    background-image: url("hero_image.jpg");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    background-color: #31416a;
    height: 380px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
}

.hero-msg {
    background-color: white;
    color: black;
    min-height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    font-size: 0.85rem;
    position: relative;
    width: 80%;
    margin-bottom: 25px;
    padding: 8px;
}

.hero-msg p {
    color: black;
}

.hero-msg a {
    color: #007185;
}

/* Shop / Product Section */
.shop-section {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-evenly;
    background-color: #e2e7e6;
    padding-bottom: 15px;
}

.box {
    min-height: 450px;
    width: 23%;
    background-color: white;
    padding: 20px 0 15px;
    margin-top: 15px;
}

.box-content {
    margin-left: 1rem;
    margin-right: 1rem;
}

.box-content h2 {
    min-height: 48px;
}

.box-img {
    height: 260px;
    background-size: cover;
    background-position: center;
    margin-top: 1rem;
    margin-bottom: 1rem;
}

.product-price {
    color: #b12704;
    font-size: 1.2rem;
    font-weight: bold;
    margin-bottom: 12px;
}

/* Add to Cart Button */
.add-cart-btn {
    width: 100%;
    padding: 10px;
    background-color: #ffd814;
    border: 1px solid #fcd200;
    border-radius: 20px;
    cursor: pointer;
    font-size: 0.9rem;
    font-weight: 600;
}

.add-cart-btn:hover {
    background-color: #f7ca00;
}

.add-cart-btn:active {
    transform: scale(0.98);
}

/* Shopping Cart */
.cart-section {
    background-color: white;
    padding: 25px;
    margin: 30px 20px;
    border: 1px solid #ddd;
}

.cart-section h2 {
    margin-bottom: 15px;
}

.cart-items-count {
    margin-bottom: 15px;
}

.empty-cart {
    color: #565959;
    padding: 15px 0;
}

.cart-item {
    border-bottom: 1px solid #ddd;
    padding: 18px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
}

.cart-product-details h3 {
    margin-bottom: 8px;
}

.cart-product-details p {
    margin-top: 5px;
    color: #565959;
}

.quantity-controls {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.quantity-controls button {
    padding: 7px 12px;
    cursor: pointer;
    border: none;
    background-color: #ffd814;
    border-radius: 4px;
    font-size: 16px;
}

.quantity-controls button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.quantity-controls .remove-btn {
    background-color: #e7e9ec;
    font-size: 13px;
}

.cart-summary {
    margin-top: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
}

#cart-total {
    color: #b12704;
}

#clear-cart-btn {
    background-color: #e7e9ec;
    border: 1px solid #adb1b8;
    border-radius: 5px;
    padding: 9px 15px;
    cursor: pointer;
}

#clear-cart-btn:hover {
    background-color: #d5d9d9;
}

/* Footer */
.footer {
    margin-top: 15px;
}

.foot-panel1 {
    background-color: #37475a;
    color: white;
    height: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 0.85rem;
    cursor: pointer;
}

.foot-panel2 {
    background-color: #222f3d;
    color: white;
    min-height: 300px;
    display: flex;
    justify-content: space-evenly;
    flex-wrap: wrap;
    padding-bottom: 20px;
}

ul {
    margin-top: 20px;
    list-style: none;
}

ul a {
    display: block;
    font-size: 0.85rem;
    margin-top: 10px;
    color: #dddddd;
    cursor: pointer;
}

.foot-panel3 {
    background-color: #222f3d;
    color: white;
    border-top: 0.5px solid white;
    min-height: 70px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.foot-panel3 .logo {
    height: 50px;
    width: 100px;
}

.footer-language {
    color: white;
    padding: 8px 15px;
    margin-left: 30px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
}

.footer-language img {
    width: 20px;
    height: 15px;
}

.foot-panel4 {
    background-color: #131A22;
    color: white;
    min-height: 88px;
    font-size: 0.75rem;
    text-align: center;
    padding-bottom: 15px;
}

.pages {
    padding-top: 25px;
}

.pages a {
    margin: 0 8px;
}

.copyright {
    padding-top: 10px;
}

/* Responsive layout */
@media (max-width: 900px) {
    .navbar {
        flex-wrap: wrap;
        padding: 8px;
    }

    .nav-search {
        order: 2;
        width: 100%;
    }

    .box {
        width: 46%;
    }

    .panel-ops {
        width: auto;
    }

    .panel-deals {
        display: none;
    }
}

@media (max-width: 550px) {
    .box {
        width: 90%;
    }

    .hero-section {
        height: 250px;
    }

    .hero-msg {
        width: 95%;
    }

    .cart-item {
        align-items: flex-start;
        flex-direction: column;
    }

    .foot-panel2 {
        flex-direction: column;
        padding-left: 25px;
    }
}
