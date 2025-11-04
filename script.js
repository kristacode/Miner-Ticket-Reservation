// Event data (from tickets.txt)
const events = [
    {name: "Bad_Bunny", type: "Concert", price: 50},
    {name: "Hugel", type: "Concert", price: 60},
    {name: "PinkPanteress", type: "Concert", price: 55},
    {name: "Kendrick_Lamar", type: "Concert", price: 70},
    {name: "One_Battle_After_Another", type: "Movie", price: 15},
    {name: "Tron_Ares", type: "Movie", price: 20},
    {name: "Good_Boy", type: "Movie", price: 30},
    {name: "Demon_Slayer", type: "Movie", price: 25},
    {name: "Museums", type: "Exhibition", price: 25},
    {name: "Art_Gallary", type: "Exhibition", price: 35},
    {name: "Photograph_Gallary", type: "Exhibition", price: 20},
    {name: "Video_Game_Exhibit", type: "Exhibition", price: 45},
    {name: "UTEP_Football", type: "Sports", price: 40},
    {name: "UTEP_Basketball", type: "Sports", price: 45},
    {name: "Broncos", type: "Sports", price: 35},
    {name: "Detroit_Lions", type: "Sports", price: 50},
    {name: "Camp_FlogNaw", type: "Festival", price: 30},
    {name: "WinterFest", type: "Festival", price: 50},
    {name: "Chalk_Block", type: "Festival", price: 40},
    {name: "Coachella", type: "Festival", price: 60},
];

// CART
let cart = [];

// DOM Elements
const carousel = document.getElementById('event-carousel');
const typeButtons = document.querySelectorAll('.type-btn');
const cartItems = document.getElementById('cart-items');
const subtotalEl = document.getElementById('subtotal');
const checkoutBtn = document.getElementById('checkout-btn');
const modal = document.getElementById('checkout-modal');
const closeModal = document.querySelector('.close');
const confirmPayment = document.getElementById('confirm-payment');
const checkoutSummary = document.getElementById('checkout-summary');

// Display events
function displayEvents(type){
    carousel.innerHTML = '';
    const filtered = events.filter(e => e.type === type);
    filtered.forEach(ev => {
        const card = document.createElement('div');
        card.classList.add('event-card');
        card.innerHTML = `
            <img src="images/${ev.name}.jpg" alt="${ev.name}">
            <h3>${ev.name.replace(/_/g,' ')}</h3>
            <p>$${ev.price}</p>
            <button onclick="addToCart('${ev.name}')">Add to Cart</button>
        `;
        carousel.appendChild(card);
    });
}

// Add to cart
function addToCart(name){
    const ev = events.find(e=>e.name===name);
    cart.push(ev);
    updateCart();
}

// Update cart
function updateCart(){
    if(cart.length === 0){
        cartItems.innerHTML = '<p>No tickets added yet.</p>';
    } else {
        cartItems.innerHTML = '';
        let sum = 0;
        cart.forEach((c,i)=>{
            const p = document.createElement('p');
            p.textContent = `${c.name.replace(/_/g,' ')} - $${c.price}`;
            cartItems.appendChild(p);
            sum += c.price;
        });
        subtotalEl.textContent = `Subtotal: $${sum.toFixed(2)}`;
    }
}

// Handle type button click
typeButtons.forEach(btn=>{
    btn.addEventListener('click',()=>{
        typeButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        displayEvents(btn.dataset.type);
    });
});

// Horizontal scroll
document.querySelector('.scroll-btn.left').addEventListener('click', ()=> {
    carousel.scrollBy({left: -300, behavior: 'smooth'});
});
document.querySelector('.scroll-btn.right').addEventListener('click', ()=> {
    carousel.scrollBy({left: 300, behavior: 'smooth'});
});

// Checkout modal
checkoutBtn.addEventListener('click', ()=> {
    if(cart.length === 0) return alert('Cart is empty!');
    checkoutSummary.innerHTML = '';
    let sum = 0;
    cart.forEach(c=>{
        checkoutSummary.innerHTML += `<p>${c.name.replace(/_/g,' ')} - $${c.price}</p>`;
        sum += c.price;
    });
    checkoutSummary.innerHTML += `<p>Subtotal: $${sum.toFixed(2)}</p>`;
    modal.style.display = 'block';
});

// Close modal
closeModal.addEventListener('click', ()=> modal.style.display = 'none');

// Confirm Payment
confirmPayment.addEventListener('click', ()=>{
    let discountCode = document.getElementById('discount-code').value;
    let protection = document.getElementById('ticket-protection').checked;
    let cc = document.getElementById('cc-number').value;
    if(cc.length!==16 || !/^\d+$/.test(cc)) return alert('Invalid credit card!');
    let subtotal = cart.reduce((a,b)=>a+b.price,0);
    let discount = 0;
    if(discountCode==='STUDENT10') discount=subtotal*0.1;
    else if(discountCode==='VIP20') discount=subtotal*0.2;
    let protectionFee = protection?7:0;
    let tax = (subtotal-discount+protectionFee)*0.0825;
    let total = subtotal-discount+protectionFee+tax;
    alert(`Payment successful!\nTotal: $${total.toFixed(2)}`);
    cart = [];
    updateCart();
    modal.style.display='none';
});

// Init
displayEvents('Concert');
