'use strict';

const meals = [
  {id:1,name:'Party Jollof Rice',category:'rice',price:3500,tag:'Customer favourite',description:'Smoky Nigerian-style jollof rice with rich tomato and pepper flavour.',image:'images/jollof-rice.jpg'},
  {id:2,name:'Nigerian Fried Rice',category:'rice',price:4000,tag:'Popular',description:'Colourful fried rice with vegetables and tasty sides.',image:'images/fried-rice.jpg'},
  {id:3,name:'Egusi Soup',category:'soups',price:3500,tag:'Traditional',description:'A rich melon-seed soup, full of familiar Nigerian flavours.',image:'images/egusi-soup.jpg'},
  {id:4,name:'Pounded Yam & Egusi',category:'soups',price:5000,tag:'Local favourite',description:'Smooth pounded yam served with hearty egusi soup.',image:'images/pounded-yam-egusi.jpg'},
  {id:5,name:'Amala, Ewedu & Gbegiri',category:'soups',price:4500,tag:'Traditional',description:'A much-loved Yoruba combination served with rich soups.',image:'images/amala-ewedu-gbegiri.jpg'},
  {id:6,name:'Okra Soup',category:'soups',price:3500,tag:'Homestyle',description:'A comforting Nigerian okra soup with a rich, satisfying texture.',image:'images/okra-soup.jpg'},
  {id:7,name:'Beef Suya',category:'grills',price:3000,tag:'Street-food classic',description:'Spicy grilled beef skewers with onions and fresh garnish.',image:'images/suya.jpg'},
  {id:8,name:'Grilled Chicken',category:'grills',price:4500,tag:'Fresh off the grill',description:'Seasoned grilled chicken with a delicious smoky finish.',image:'images/grilled-chicken.jpg'},
  {id:9,name:'Beans Porridge',category:'sides',price:2500,tag:'Comfort food',description:'Soft beans cooked in a flavourful Nigerian-style sauce.',image:'images/beans-porridge.jpg'},
  {id:10,name:'Yam Fries',category:'sides',price:2000,tag:'Perfect side',description:'Golden yam pieces served as a tasty side dish.',image:'images/yam-fries.jpg'},
  {id:11,name:'Zobo Drink',category:'drinks',price:1000,tag:'Refreshing',description:'A chilled hibiscus drink inspired by a Nigerian favourite.',image:'images/zobo-drink.jpg'},
  {id:12,name:'Chapman',category:'drinks',price:1500,tag:'Classic cooler',description:'A colourful, refreshing Nigerian-style fruit drink.',image:'images/chapman.jpg'}
];

const CART_KEY = 'group13Cart';
const money = amount => '₦' + Number(amount).toLocaleString('en-NG');
function readCart(){
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.map(row => {
      const meal = meals.find(item => item.id === Number(row.id));
      const quantity = Math.max(1, Math.min(99, Math.floor(Number(row.quantity) || 1)));
      return meal ? {id:meal.id, quantity} : null;
    }).filter(Boolean);
  } catch { return []; }
}
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadges(); }
function cartCount(){ return readCart().reduce((sum,row)=>sum+row.quantity,0); }
function cartTotal(){ return readCart().reduce((sum,row)=>{const meal=meals.find(item=>item.id===row.id);return sum+(meal?meal.price*row.quantity:0);},0); }
function updateCartBadges(){ document.querySelectorAll('[data-cart-count]').forEach(el=>el.textContent=cartCount()); }
function addToCart(id){
  const cart=readCart(); const existing=cart.find(row=>row.id===id);
  if(existing) existing.quantity=Math.min(99,existing.quantity+1); else cart.push({id,quantity:1});
  saveCart(cart); showToast('Added to your cart.');
}
let toastTimer;
function showToast(message){const toast=document.getElementById('cartToast');if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}
function mealCard(meal){
  return `<article class="food-card"><div class="food-image" style="background-image:url('${meal.image}')"><span class="food-tag">${meal.tag}</span></div><div class="food-info"><div class="food-info-top"><h3>${meal.name}</h3><span class="food-price">${money(meal.price)}</span></div><p>${meal.description}</p><button class="add-button" type="button" data-meal-id="${meal.id}">＋ Add to cart</button></div></article>`;
}
function setupMenu(){
  const grid=document.getElementById('menuGrid'); if(!grid)return;
  const search=document.getElementById('menuSearch'); const count=document.getElementById('menuCount');
  let category='all';
  function render(){
    const term=search.value.trim().toLowerCase();
    const visible=meals.filter(meal=>(category==='all'||meal.category===category)&&(meal.name.toLowerCase().includes(term)||meal.description.toLowerCase().includes(term)));
    count.textContent=`${String(visible.length).padStart(2,'0')} DISHES`;
    grid.innerHTML=visible.length?visible.map(mealCard).join(''):'<p class="empty-state">No dishes found. Try another search or category.</p>';
  }
  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelectorAll('[data-filter]').forEach(item=>item.classList.remove('active'));
    button.classList.add('active'); category=button.dataset.filter; render();
  }));
  search.addEventListener('input',render); render();
}
function setupCart(){
  const container=document.getElementById('cartItems'); if(!container)return;
  const subtotal=document.getElementById('cartSubtotal'); const total=document.getElementById('cartTotal');
  const empty=document.getElementById('cartEmpty'); const summary=document.getElementById('cartSummary');
  function render(){
    const cart=readCart(); const hasItems=cart.length>0;
    empty.hidden=hasItems; summary.hidden=!hasItems;
    container.innerHTML=cart.map(row=>{
      const meal=meals.find(item=>item.id===row.id);
      return `<article class="cart-item"><img src="${meal.image}" alt="${meal.name}"><div class="cart-item-details"><h3>${meal.name}</h3><p>${money(meal.price)} each</p><button class="remove-link" type="button" data-remove="${meal.id}">Remove</button></div><div class="quantity-control"><button type="button" aria-label="Decrease ${meal.name}" data-quantity="${meal.id}" data-change="-1">−</button><span>${row.quantity}</span><button type="button" aria-label="Increase ${meal.name}" data-quantity="${meal.id}" data-change="1">＋</button></div><strong class="cart-line-total">${money(meal.price*row.quantity)}</strong></article>`;
    }).join('');
    subtotal.textContent=money(cartTotal()); total.textContent=money(cartTotal()); updateCartBadges();
  }
  container.addEventListener('click',event=>{
    const remove=event.target.closest('[data-remove]'); const change=event.target.closest('[data-quantity]');
    let cart=readCart();
    if(remove){cart=cart.filter(row=>row.id!==Number(remove.dataset.remove));saveCart(cart);render();return;}
    if(change){const row=cart.find(item=>item.id===Number(change.dataset.quantity));if(row){row.quantity+=Number(change.dataset.change);if(row.quantity<1)cart=cart.filter(item=>item.id!==row.id);if(row.quantity>99)row.quantity=99;}saveCart(cart);render();}
  });
  document.getElementById('clearCart').addEventListener('click',()=>{saveCart([]);render();});
  document.getElementById('checkoutForm').addEventListener('submit',event=>{
    event.preventDefault(); if(!readCart().length){render();return;} if(!event.currentTarget.reportValidity())return;
    const details=new FormData(event.currentTarget); const order=readCart().map(row=>{const meal=meals.find(item=>item.id===row.id);return `${row.quantity} × ${meal.name} — ${money(meal.price*row.quantity)}`;}).join('\n');
    const reference='G13-'+Date.now().toString().slice(-7);
    const output=document.getElementById('checkoutResult');
    output.textContent=`Demo order ${reference}\nCustomer: ${details.get('customerName')}\nPhone: ${details.get('phone')}\nAddress: ${details.get('address')}\n\n${order}\n\nTotal: ${money(cartTotal())}\n\nThis is a front-end demonstration only. No order has been sent and no payment was taken.`;
    output.hidden=false; saveCart([]);render();event.currentTarget.reset();
  });
  render();
}
function setupNavigation(){
  const toggle=document.getElementById('menuToggle');const nav=document.getElementById('navLinks');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',event=>{if(event.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});}
}
function setupContact(){
  const form=document.getElementById('contactForm');if(!form)return;
  form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;document.getElementById('contactMessage').textContent='Thank you! This demo validates your message but does not send or store it.';form.reset();});
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-meal-id]');if(button)addToCart(Number(button.dataset.mealId));});
document.querySelectorAll('[data-year], #year').forEach(el=>el.textContent=new Date().getFullYear());
setupNavigation();setupMenu();setupCart();setupContact();updateCartBadges();
