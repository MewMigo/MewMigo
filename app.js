function productCard(p){
 return `<article class="product-card">
   <div class="product-icon">${p.icon}</div>
   <div class="product-body">
    <span class="pill">${label(p.category)}</span>
    <h3>${p.name}</h3>
    <p class="muted">${p.description}</p>
    <div class="product-meta"><span>Best for: <strong>${p.bestFor}</strong></span></div>
    <a class="btn small primary" href="${p.url}" target="_blank" rel="nofollow sponsored noopener">Check price at ${p.retailer} →</a>
   </div>
 </article>`;
}
function label(c){return ({toys:"Toys",furniture:"Furniture",feeding:"Feeding",litter:"Litter",grooming:"Grooming",travel:"Travel & Safety"})[c]||c;}
function renderProducts(list,target){
 const el=document.querySelector(target); if(!el)return;
 el.innerHTML=list.map(productCard).join("") || `<div class="empty">No products matched your search.</div>`;
}
function initShop(){
 const grid=document.querySelector("#product-grid"); if(!grid)return;
 const params=new URLSearchParams(location.search);
 const initial=params.get("category")||"all";
 const search=document.querySelector("#search");
 const category=document.querySelector("#category");
 if(category) category.value=initial;
 if(search) search.value=params.get("q")||"";
 function update(){
  const q=(search?.value||"").toLowerCase().trim();
  const cat=category?.value||"all";
  const filtered=PRODUCTS.filter(p=>(cat==="all"||p.category===cat) && (!q || `${p.name} ${p.description} ${p.bestFor} ${p.category}`.toLowerCase().includes(q)));
  renderProducts(filtered,"#product-grid");
 }
 search?.addEventListener("input",update);
 category?.addEventListener("change",update);
 update();
}
function initHeader(){
 const toggle=document.querySelector(".menu-toggle");
 const nav=document.querySelector(".site-header nav");
 if(toggle && nav){
  const close=()=>{
   nav.classList.remove("open");
   toggle.setAttribute("aria-expanded","false");
   toggle.setAttribute("aria-label","Open menu");
  };
  toggle.addEventListener("click",()=>{
   const isOpen=toggle.getAttribute("aria-expanded")==="true";
   nav.classList.toggle("open",!isOpen);
   toggle.setAttribute("aria-expanded",String(!isOpen));
   toggle.setAttribute("aria-label",isOpen?"Open menu":"Close menu");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",close));
  document.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
 }
 const homeSearch=document.querySelector(".header-search input");
 homeSearch?.addEventListener("keydown",event=>{
  if(event.key==="Enter"){
   event.preventDefault();
   const query=homeSearch.value.trim();
   location.href=query ? `shop.html?q=${encodeURIComponent(query)}` : "shop.html";
  }
 });
}
document.addEventListener("DOMContentLoaded",()=>{
 if(typeof PRODUCTS!=="undefined") renderProducts(PRODUCTS.slice(0,6),"#featured-products");
 initShop();
 initHeader();
});
