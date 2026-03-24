const API = "http://localhost:3000/products";

function loadProducts() {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("productTable");
      table.innerHTML = "";

      let total = 0;

      data.forEach(p => {
        let status = "";
        if (p.quantity == 0) {
          status = '<span class="badge out-stock">Out of Stock</span>';
        } else if (p.quantity <= 10) {
          status = '<span class="badge low-stock">Low Stock</span>';
        } else {
          status = '<span class="badge in-stock">In Stock</span>';
        }

        total += p.quantity * p.price;

        table.innerHTML += `
          <tr>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>${p.quantity}</td>
            <td>${status}</td>
            <td>₹${p.price}</td>
            <td>${p.supplier}</td>
            <td>
              <button onclick="deleteProduct(${p.id})">Delete</button>
            </td>
          </tr>
        `;
      });

      document.getElementById("totalValue").innerText = total;
    });
}

function addProduct() {
  const data = {
    name: document.getElementById("name").value,
    category: document.getElementById("category").value,
    quantity: document.getElementById("quantity").value,
    price: document.getElementById("price").value,
    supplier: document.getElementById("supplier").value
  };

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  }).then(() => loadProducts());
}

function deleteProduct(id) {
  fetch(`${API}/${id}`, { method: "DELETE" })
    .then(() => loadProducts());
}

loadProducts();