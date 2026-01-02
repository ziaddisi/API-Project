const params = new URLSearchParams(window.location.search);
const category = params.get("cat");

document.getElementById("title").innerText = category;

fetchData(`/products/category/${category}`).then(data => {
    const container = document.getElementById("products");

    data.products.forEach(p => {
        container.innerHTML += `
      <div class="col-md-4">
        <div class="card">
          <img src="${p.thumbnail}">
          <div class="card-body">
            <h5>${p.title}</h5>
            <p>$${p.price}</p>
            <a href="product.html?id=${p.id}" class="btn btn-success">
              Details
            </a>
          </div>
        </div>
      </div>
    `;
    });
});
