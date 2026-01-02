const id = new URLSearchParams(window.location.search).get("id");

fetchData(`/products/${id}`).then(p => {
    document.getElementById("product").innerHTML = `
    <div class="card">
      <img src="${p.thumbnail}" class="w-50 mx-auto">
      <div class="card-body">
        <h2>${p.title}</h2>
        <p>${p.description}</p>
        <h4>$${p.price}</h4>
        <p>Stock: ${p.stock}</p>
      </div>
    </div>
  `;
});
