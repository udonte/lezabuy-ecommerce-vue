export const getProducts = async () => {
  const res = await fetch("https://fakestoreapi.com/products?limit=6");
  return res.json();
};
