let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;

  let cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";
  cart.forEach(item => {
    cartList.innerHTML += `<li>${item.name} - $${item.price}</li>`;
  });

  document.getElementById("total").innerText = "Total: $" + total;
}
