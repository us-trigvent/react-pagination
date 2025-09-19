import { useEffect, useState } from "react";

import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  const PAGE_SIZE = 10;
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const TOTAL_PAGES = Math.ceil(data.length / PAGE_SIZE);
  const start = currentPage * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const handlePaginationClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    console.log(pageNumber);
  };
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setData(data.products);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };
   const handleNext = () => {
      setCurrentPage((prev) => prev + 1);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  console.log(currentPage, TOTAL_PAGES);
  return (
    <>
      <h1 className="text-center my-8 font-medium text-2xl">Products</h1>
      {data.length === 0 ? (
        <div>Loading...</div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-4">
          {data.slice(start, end).map((item) => {
            return (
              <ProductCard
                key={item.id}
                productImage={item.thumbnail}
                productTitle={item.title}
              />
            );
          })}
        </div>
      )}
      <div className="text-center flex gap-3 justify-center items-center my-8">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className="p-2 border cursor-pointer disabled:cursor-not-allowed"
        >
          Prev
        </button>
        {[...Array(TOTAL_PAGES).keys()].map((n) => {
          return (
            <button
              className={`p-2 border cursor-pointer ${
                currentPage === n ? "bg-blue-500 text-white" : ""
              }`}
              onClick={() => handlePaginationClick(n)}
            >
              {n}
            </button>
          );
        })}
        <button
          onClick={handleNext}
          disabled={currentPage === TOTAL_PAGES - 1}
          className="p-2 disabled:cursor-not-allowed border cursor-pointer"
        >
          Next
        </button>
      </div>
    </>
  );
}

export default App;
