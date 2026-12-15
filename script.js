// Data menu dapat diedit langsung di bagian ini.
const menuItems = [
  {name:"Soto Ayam",category:"berat",price:8000,description:"Soto hangat dengan kuah gurih.",tag:"Makanan berat",image:"assets/soto.jpg"},
  {name:"Bakso",category:"berat",price:8000,description:"Bakso dengan kuah hangat.",tag:"Makanan berat",image:"assets/bakso.jpg"},
  {name:"Mie Ayam",category:"berat",price:8000,description:"Mie ayam dengan topping ayam.",tag:"Makanan berat",image:"assets/mie-ayam.jpg"},
  {name:"Ayam Geprek",category:"berat",price:8000,description:"Ayam dengan sambal pilihan.",tag:"Makanan berat",image:"assets/ayam-geprek.jpg"},
  {name:"Pop Mie",category:"berat",price:7000,description:"Mi instan cup praktis dan hangat.",tag:"Makanan berat",image:"assets/pop-mie.jpg"},
  {name:"Nasi Kuning",category:"berat",price:6000,description:"Nasi kuning dengan lauk pelengkap.",tag:"Makanan berat",image:"assets/nasi-kuning.jpg"},
  {name:"Mie Kampleng",category:"berat",price:7000,description:"Menu mi khas kantin.",tag:"Makanan berat",image:"assets/mie-kampleng.jpg"},
  {name:"Ayam Katsu",category:"berat",price:8000,description:"Ayam katsu dengan pelengkap.",tag:"Makanan berat",image:"assets/ayam-katsu.jpg"},
  {name:"Nasi Goreng",category:"berat",price:8000,description:"Nasi goreng sederhana untuk makan siang.",tag:"Makanan berat",image:"assets/nasi-goreng.jpg"},
  {name:"Nasi Ayam",category:"berat",price:8000,description:"Nasi dengan lauk ayam.",tag:"Makanan berat",image:"assets/nasi-ayam.jpg"},
  {name:"Roti Isi",category:"ringan",price:5000,description:"Roti praktis dengan isian.",tag:"Camilan",image:"assets/Roti-isi.jpg"},
  {name:"Risoles",category:"ringan",price:2500,description:"Camilan gurih dengan isian.",tag:"Camilan",image:"assets/risol.jpg"},
  {name:"Tahu Isi",category:"ringan",price:1000,description:"Gorengan tahu dengan isian sayur.",tag:"Camilan",image:"assets/tahu-isi.jpg"},
  {name:"Tempe Goreng",category:"ringan",price:1500,description:"Tempe goreng renyah.",tag:"Camilan",image:"assets/tempe.jpg"},
  {name:"Pisang Goreng",category:"ringan",price:3000,description:"Pisang goreng untuk teman istirahat.",tag:"Camilan",image:"assets/pisang-goreng.jpg"},
  {name:"Sosis Bakar",category:"ringan",price:5000,description:"Sosis dengan saus pilihan.",tag:"Camilan",image:"assets/sosis-bakar.jpg"},
  {name:"Siomay",category:"ringan",price:8000,description:"Siomay dengan saus kacang.",tag:"Camilan",image:"assets/Siomai.jpg"},
  {name:"Kentang Goreng",category:"ringan",price:8000,description:"Kentang goreng renyah.",tag:"Camilan",image:"assets/kentang.jpg"},
  {name:"Donat",category:"ringan",price:2500,description:"Donat dengan topping pilihan.",tag:"Camilan",image:"assets/donat.jpg"},
  {name:"Makaroni",category:"ringan",price:2000,description:"Camilan makaroni berbumbu.",tag:"Camilan",image:"assets/makaroni.jpg"},
  {name:"Air Mineral Santri",category:"minuman",price:3500,description:"Air mineral kemasan merek Santri.",tag:"Minuman",image:"assets/santri.jpg"},
  {name:"Air Mineral",category:"minuman",price:4000,description:"Air mineral kemasan.",tag:"Minuman",image:"assets/mineral.jpg"},
  {name:"Tebs",category:"minuman",price:5000,description:"Minuman teh berkarbonasi.",tag:"Minuman",image:"assets/teb.jpg"},
  {name:"Susu Milku",category:"minuman",price:4000,description:"Susu kemasan Milku.",tag:"Minuman",image:"assets/milku.jpg"},
  {name:"Teh Kotak",category:"minuman",price:5000,description:"Teh siap minum kemasan kotak.",tag:"Minuman",image:"assets/teh-kotak.jpg"},
  {name:"Teh Pucuk",category:"minuman",price:5000,description:"Teh siap minum dalam botol.",tag:"Minuman",image:"assets/teh-pucuk.jpg"},
  {name:"Lasegar Leci",category:"minuman",price:5000,description:"Minuman penyegar rasa leci.",tag:"Minuman",image:"assets/leci.jpg"},
  {name:"Lasegar Lemon",category:"minuman",price:5000,description:"Minuman penyegar rasa lemon.",tag:"Minuman",image:"assets/lemon.jpg"},
  {name:"Pocari Sweat",category:"minuman",price:7000,description:"Minuman pengganti ion tubuh.",tag:"Minuman",image:"assets/pokari.jpg"},
  {name:"Kopi Susu Kemasan",category:"minuman",price:5000,description:"Minuman kopi susu kemasan.",tag:"Minuman",image:"assets/kopi.jpg"}
];


const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("menuSearch");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";
const CART_KEY = "keranjangSMAGA";
const rupiah = value => new Intl.NumberFormat("id-ID", {style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);

function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function renderMenu() {
  const keyword = searchInput.value.trim().toLowerCase();
  const filtered = menuItems.map((item,index)=>({...item,id:String(index)})).filter(item => {
    const matchesFilter = activeFilter === "all" || item.category === activeFilter;
    const matchesSearch = `${item.name} ${item.description}`.toLowerCase().includes(keyword);
    return matchesFilter && matchesSearch;
  });
  menuGrid.innerHTML = filtered.map(item => {
    const photo = item.image ? `<img src="${item.image}" alt="Foto ${item.name}" loading="lazy">` : `<span class="photo-placeholder-text">FOTO MENU</span>`;
    return `<article class="menu-card">
      <div class="menu-photo">${photo}<span class="photo-tag">${item.tag}</span></div>
      <div class="menu-info">
        <h3>${item.name}</h3><p>${item.description}</p>
        <div class="menu-bottom"><span class="menu-price">${rupiah(item.price)}</span><span class="menu-category">Perkiraan harga</span></div>
        <button class="menu-order-btn" type="button" data-order-id="${item.id}">+ Pesan Menu</button>
      </div></article>`;
  }).join("");
  emptyState.hidden = filtered.length !== 0;
}

document.querySelectorAll(".filter-btn").forEach(button => button.addEventListener("click", () => {
  document.querySelector(".filter-btn.active")?.classList.remove("active");
  button.classList.add("active"); activeFilter = button.dataset.filter; renderMenu();
}));
searchInput.addEventListener("input", renderMenu);

// Modal detail menu dan pemilihan jumlah
const orderModal = document.createElement("div");
orderModal.className = "order-modal";
orderModal.innerHTML = `<div class="order-dialog" role="dialog" aria-modal="true" aria-labelledby="orderTitle">
  <button class="order-close" type="button" aria-label="Tutup">&times;</button>
  <img id="orderImage" src="" alt="">
  <h3 id="orderTitle"></h3><p id="orderDescription"></p><strong class="order-price" id="orderPrice"></strong>
  <div class="order-qty"><button type="button" id="qtyMinus" aria-label="Kurangi">−</button><strong id="qtyValue">1</strong><button type="button" id="qtyPlus" aria-label="Tambah">+</button></div>
  <button type="button" class="order-confirm" id="addToCartButton">Tambahkan ke Keranjang</button>
</div>`;
document.body.appendChild(orderModal);
let selectedProduct = null, selectedQty = 1;
const closeOrderModal = () => orderModal.classList.remove("show");
function updateQty() { document.getElementById("qtyValue").textContent = selectedQty; }
menuGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-order-id]");
  if (!button) return;
  selectedProduct = menuItems[Number(button.dataset.orderId)];
  selectedQty = 1; updateQty();
  document.getElementById("orderImage").src = selectedProduct.image;
  document.getElementById("orderImage").alt = selectedProduct.name;
  document.getElementById("orderTitle").textContent = selectedProduct.name;
  document.getElementById("orderDescription").textContent = selectedProduct.description;
  document.getElementById("orderPrice").textContent = rupiah(selectedProduct.price);
  orderModal.classList.add("show");
});
document.getElementById("qtyMinus").addEventListener("click",()=>{selectedQty=Math.max(1,selectedQty-1);updateQty();});
document.getElementById("qtyPlus").addEventListener("click",()=>{selectedQty=Math.min(99,selectedQty+1);updateQty();});
orderModal.querySelector(".order-close").addEventListener("click",closeOrderModal);
orderModal.addEventListener("click",e=>{if(e.target===orderModal)closeOrderModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeOrderModal();});
document.getElementById("addToCartButton").addEventListener("click",()=>{
  if(!selectedProduct)return;
  const cart=getCart();
  const found=cart.find(item=>item.id===String(menuItems.indexOf(selectedProduct)));
  if(found) found.jumlah+=selectedQty;
  else cart.push({id:String(menuItems.indexOf(selectedProduct)),nama:selectedProduct.name,harga:selectedProduct.price,gambar:selectedProduct.image,jumlah:selectedQty});
  saveCart(cart);
  window.location.href="keranjang.html";
});

// Navigasi mobile
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const isOpen=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(isOpen));});
navLinks.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

// Progress scroll dan kembali ke atas
const progress=document.getElementById("scrollProgress");
const backToTop=document.getElementById("backToTop");
const sections=[...document.querySelectorAll("main section[id]")];
window.addEventListener("scroll",()=>{
  const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=`${maxScroll>0?(window.scrollY/maxScroll)*100:0}%`;
  backToTop.classList.toggle("show",window.scrollY>500);
  let current="home"; sections.forEach(section=>{if(window.scrollY>=section.offsetTop-150)current=section.id;});
  document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`));
},{passive:true});
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
document.getElementById("year").textContent=new Date().getFullYear();
renderMenu();

// Lightbox foto menu tetap tersedia
const lightbox=document.createElement("div"); lightbox.className="image-lightbox";
lightbox.innerHTML=`<button class="lightbox-close" aria-label="Tutup gambar">&times;</button><img src="" alt="Gambar menu diperbesar">`;
document.body.appendChild(lightbox);
const lightboxImage=lightbox.querySelector("img");
document.addEventListener("click",event=>{
  const image=event.target.closest(".menu-card .menu-photo img");
  if(image){lightboxImage.src=image.src;lightboxImage.alt=image.alt;lightbox.classList.add("active");}
});
lightbox.addEventListener("click",event=>{if(event.target===lightbox||event.target.classList.contains("lightbox-close")){lightbox.classList.remove("active");lightboxImage.src="";}});
