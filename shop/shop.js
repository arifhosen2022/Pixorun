// PIXORUN Shop storefront. Set these values to the PIXORUN Supabase project URL and publishable/anon key.
const SUPABASE_URL = "https://ljqggnqvtnomzrxpapfo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_2UKZf6rx3rgg04ha0hwBqA_bBOoM5_D";
const CART_KEY = "pixorun_shop_cart_v1";
const money = value => new Intl.NumberFormat("en-BD",{style:"currency",currency:"BDT",maximumFractionDigits:2}).format(Number(value||0));
const $ = selector => document.querySelector(selector);
let supabase = null, products = [], categories = [], activeCategory = "", cart = readCart();
function readCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||"[]")}catch{return []}}
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));renderCartCount()}
function renderCartCount(){$("#cartCount").textContent=cart.reduce((sum,item)=>sum+item.quantity,0);$("#drawerCount").textContent="("+cart.reduce((sum,item)=>sum+item.quantity,0)+")"}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200)}
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]))}
function productImage(product){return product.shop_product_images?.[0]?.image_url||""}
function renderCategories(){
 const grid=$("#categoryGrid"),filters=$("#filterRow");
 const cards=categories.map((category,index)=>`<button class="category-card" data-category="${escapeHtml(category.id)}"><span class="category-symbol">${["✳","◈","✦","✺","⌁","✧"][index%6]}</span><span><b>${escapeHtml(category.name)}</b><small>Explore collection</small></span><i>↗</i></button>`).join("");
 grid.innerHTML=`<button class="category-card cat-lifestyle" data-category=""><span class="category-symbol">✳</span><span><b>All categories</b><small>Explore everything</small></span><i>↗</i></button>${cards||'<div class="category-empty">Add categories in the Shop admin to display them here.</div>'}`;
 filters.innerHTML='<button class="filter-chip selected" data-category="">All products</button>'+categories.map(c=>`<button class="filter-chip" data-category="${escapeHtml(c.id)}">${escapeHtml(c.name)}</button>`).join("");
 document.querySelectorAll("[data-category]").forEach(button=>button.addEventListener("click",()=>{activeCategory=button.dataset.category;document.querySelectorAll(".filter-chip").forEach(chip=>chip.classList.toggle("selected",chip.dataset.category===activeCategory));renderProducts();$("#products").scrollIntoView({behavior:"smooth"})}));
}
function renderProducts(){
 const query=$("#searchInput").value.trim().toLowerCase(),sort=$("#sortSelect").value;
 let visible=products.filter(p=>(!activeCategory||p.category_id===activeCategory)&&(!query||p.name.toLowerCase().includes(query)||(p.short_description||"").toLowerCase().includes(query)));
 if(sort==="price-low")visible.sort((a,b)=>Number(a.price)-Number(b.price));else if(sort==="price-high")visible.sort((a,b)=>Number(b.price)-Number(a.price));else visible.sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));
 $("#productGrid").innerHTML=visible.length?visible.map(p=>{const image=productImage(p),category=categories.find(c=>c.id===p.category_id)?.name||"PIXORUN Shop";return `<article class="product-card"><div class="product-image">${image?`<img loading="lazy" src="${escapeHtml(image)}" alt="${escapeHtml(p.name)}">`:'<span class="product-placeholder">✳</span>'}${p.is_featured?'<span class="product-badge">Featured</span>':""}</div><div class="product-info"><span class="product-category">${escapeHtml(category)}</span><h3 title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</h3><div class="product-bottom"><div><span class="price">${money(p.price)}</span>${p.compare_at_price?`<span class="old-price">${money(p.compare_at_price)}</span>`:""}</div><button class="add-button" data-add="${p.id}" aria-label="Add ${escapeHtml(p.name)} to cart">+</button></div></div></article>`}).join(""):'<div class="empty-state"><strong>No products found yet.</strong><p>Products will appear here when published in PIXORUN Shop.</p></div>';
 document.querySelectorAll("[data-add]").forEach(button=>button.addEventListener("click",()=>addToCart(button.dataset.add)));
}
function addToCart(id){const product=products.find(p=>p.id===id);if(!product)return;const item=cart.find(row=>row.product_id===id);if(item)item.quantity++;else cart.push({product_id:id,name:product.name,price:Number(product.price),image:productImage(product),quantity:1});saveCart();renderCart();toast("Added to your cart")}
function changeQuantity(id,delta){const item=cart.find(row=>row.product_id===id);if(!item)return;item.quantity+=delta;if(item.quantity<=0)cart=cart.filter(row=>row.product_id!==id);saveCart();renderCart()}
function renderCart(){
 renderCartCount();const host=$("#cartItems");
 if(!cart.length){host.innerHTML='<div class="cart-empty"><span>♧</span><h3>Your cart is waiting</h3><p>Find something you love and it will show up here.</p><button class="primary-button" id="continueShopping">Continue shopping</button></div>';$("#continueShopping").addEventListener("click",closeCart);$("#cartSubtotal").textContent=money(0);return}
 host.innerHTML=cart.map(item=>`<div class="cart-line"><img src="${escapeHtml(item.image||"")}" alt=""><div><h4>${escapeHtml(item.name)}</h4><small>${money(item.price)}</small><div class="qty-controls"><button data-qty="${item.product_id}" data-delta="-1">−</button><span>${item.quantity}</span><button data-qty="${item.product_id}" data-delta="1">+</button></div></div><strong>${money(item.price*item.quantity)}</strong></div>`).join("");
 host.querySelectorAll("[data-qty]").forEach(button=>button.addEventListener("click",()=>changeQuantity(button.dataset.qty,Number(button.dataset.delta))));
 $("#cartSubtotal").textContent=money(cart.reduce((sum,item)=>sum+item.price*item.quantity,0));
}
function openCart(){$("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true")}
async function loadCatalog(){
 if(SUPABASE_URL.includes("YOUR_PROJECT_REF")||SUPABASE_PUBLISHABLE_KEY.includes("YOUR_SUPABASE")){$("#productGrid").innerHTML='<div class="empty-state"><strong>PIXORUN Shop is being prepared.</strong><p>Connect the Supabase project to load the live product catalogue.</p></div>';$("#catalogNote").textContent="The storefront is ready for its Supabase connection.";return}
 try{
  const {createClient}=await import("https://esm.sh/@supabase/supabase-js@2");
  supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
  const [categoryResult,productResult]=await Promise.all([
   supabase.from("shop_categories").select("id,name,slug,sort_order").eq("is_active",true).order("sort_order"),
   supabase.from("shop_products").select("id,category_id,name,slug,short_description,price,compare_at_price,is_featured,created_at,shop_product_images(image_url,sort_order)").eq("status","active").order("created_at",{ascending:false})
  ]);
  if(categoryResult.error)throw categoryResult.error;if(productResult.error)throw productResult.error;
  categories=categoryResult.data||[];products=productResult.data||[];
  products.forEach(p=>p.shop_product_images?.sort((a,b)=>a.sort_order-b.sort_order));
  renderCategories();renderProducts();$("#catalogNote").textContent=products.length?products.length+" products available":"Your catalogue is ready for its first products.";
 }catch(error){console.error("PIXORUN Shop catalogue error:",error);$("#productGrid").innerHTML='<div class="empty-state"><strong>We could not load the catalogue.</strong><p>Please check the Supabase connection and public catalogue permissions.</p></div>'}
}
$("#searchInput").addEventListener("input",renderProducts);
$("#sortSelect").addEventListener("change",renderProducts);
$("#cartButton").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#year").textContent=new Date().getFullYear();renderCart();loadCatalog();