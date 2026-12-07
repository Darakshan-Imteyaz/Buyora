const categoryMap = {
  laptops: "electronics",
  tablets: "electronics",
  "womens-jewellery": "jewelery",
  "womens-watches": "jewelery",
  "mens-shirts": "men's clothing",
  "mens-shoes": "men's clothing",
  "womens-dresses": "women's clothing",
};

function convertProduct(item) {
  return {
    id: 1000 + item.id,
    title: item.title,
    price: item.price,
    description: item.description,
    category: categoryMap[item.category],
    image: item.thumbnail,
    rating: {
      rate: item.rating.toFixed(1),
      count: item.stock,
    },
  };
}

export async function getExtraProducts() {
  const res = await fetch(
    "https://dummyjson.com/products?limit=0&select=title,price,description,category,thumbnail,rating,stock"
  );
  if (!res.ok) {
    throw new Error("Could not load extra products");
  }
  const data = await res.json();

  const wanted = data.products.filter((item) => categoryMap[item.category]);
  return wanted.map((item) => convertProduct(item));
}

export async function getExtraProduct(id) {
  const res = await fetch("https://dummyjson.com/products/" + (id - 1000));
  if (!res.ok) {
    throw new Error("Could not load product");
  }
  const item = await res.json();
  return convertProduct(item);
}
