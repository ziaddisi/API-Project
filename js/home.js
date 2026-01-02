// Categories
fetchData("/products/categories").then(data => {
    const container = document.getElementById("categories");

    data.forEach(cat => {
        container.innerHTML += `
      <div class="col-md-3">
        <a href="category.html?cat=${cat.slug}">
          ${cat.name}
        </a>
      </div>
    `;
    });

});

// Products (10 only)
fetchData("/products?limit=10").then(data => {
    const container = document.getElementById("products");

    data.products.forEach(p => {
        container.innerHTML += `
      <div class="col-md-4">
        <div class="card">
          <img src="${p.thumbnail}" class="card-img-top">
          <div class="card-body">
            <h5>${p.title}</h5>
            <p>$${p.price}</p>
            <a href="product.html?id=${p.id}" class="btn btn-primary">
              View
            </a>
          </div>
        </div>
      </div>
    `;
    });
});
