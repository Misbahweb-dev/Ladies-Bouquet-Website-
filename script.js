// CHANGE THIS: country code + number, digits only
const WHATSAPP = "910000000000";

// CHANGE THESE: your products. To use a photo, add  image: "photo1.jpg"
const products = [
  {name:"Silk Saree", price:"₹2,499", type:"ethnic", icon:"🥻", color:"#f6cdd6"},
  {name:"Embroidered Kurti", price:"₹999", type:"ethnic", icon:"👚", color:"#f1e6d8"},
  {name:"Party Dress", price:"₹1,799", type:"western", icon:"👗", color:"#f9dde3"},
  {name:"Denim Jacket", price:"₹1,499", type:"western", icon:"🧥", color:"#eadbc8"},
  {name:"Handbag", price:"₹899", type:"extras", icon:"👜", color:"#f6cdd6"},
  {name:"Jewellery Set", price:"₹699", type:"extras", icon:"📿", color:"#f1e6d8"}
];

const $ = id => document.getElementById(id);
const waLink = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const visual = p => p.image ? `<img src="${p.image}" alt="${p.name}">` : p.icon;

function showProducts(filter){
  $("grid").innerHTML = products
    .filter(p => filter === "all" || p.type === filter)
    .map(p => `<article class="card">
      <div class="pic" style="background:${p.color}">${visual(p)}</div>
      <h3>${p.name}</h3><strong>${p.price}</strong>
      <a class="btn" target="_blank" rel="noopener" href="${waLink(`Hello! I want to order: ${p.name} (${p.price})`)}">Order on WhatsApp</a>
    </article>`).join("");
}
showProducts("all");

document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
  document.querySelector(".filters .active").classList.remove("active");
  b.classList.add("active");
  showProducts(b.dataset.filter);
});

products.forEach(p => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", p.name);
  b.style.background = p.color;
  b.innerHTML = visual(p);
  b.onclick = () => {
    $("big").style.background = p.color;
    $("big").innerHTML = visual(p);
    $("viewer").showModal();
  };
  $("photos").appendChild(b);
});
$("close").onclick = () => $("viewer").close();

$("menuBtn").onclick = () => {
  const open = $("nav").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
};
$("nav").onclick = () => {
  $("nav").classList.remove("open");
  $("menuBtn").setAttribute("aria-expanded", false);
};

document.querySelectorAll(".wa").forEach(a => {
  a.href = waLink(a.dataset.msg);
  a.target = "_blank";
  a.rel = "noopener";
});

$("form").onsubmit = e => {
  e.preventDefault();
  window.open(waLink(`Hello, I am ${$("name").value}. ${$("message").value}`), "_blank");
};

$("year").textContent = new Date().getFullYear();
