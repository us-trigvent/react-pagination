const ProductCard = ({ productImage, productTitle }) => {
  return (
    <>
      <div className="w-72 border p-3">
        <div>
          <img src={productImage} alt="" />
        </div>
        <div>{productTitle}</div>
      </div>
    </>
  );
};
export default ProductCard;