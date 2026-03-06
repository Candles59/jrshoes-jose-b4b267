let cart = [];
let total = 0;


const gucciImg = "https://i.postimg.cc/kgsm9mLg/IMG-20260225-140829-144.jpg";
const burberryImg = "https://i.postimg.cc/3wzbQfrR/IMG-20260225-141058-673-3.jpg";

function addToCart(name, price, image){
  cart.push({name, price, image});
  total += price;

  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("total").innerText = total;

  renderCart();
}

function renderCart(){
  const container = document.getElementById("cartItems");
  container.innerHTML = "";

  cart.forEach(item=>{
    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}">
      <div>
        <p>${item.name}</p>
        <small>$${item.price}</small>
      </div>
    `;

    container.appendChild(div);
  });
}

function toggleCart(){
  document.getElementById("cartPanel").classList.toggle("active");
}