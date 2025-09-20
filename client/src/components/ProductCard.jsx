import { assets } from "../../public/assets/assets";
import { useAppContext } from "../context/AppContext";
import { getImageUrl } from "../utils/imageUtils";

const ProductCard = ({ product }) => {
  const { currency, addToCart, removeFromCart, cartItems, navigate } =
    useAppContext();
     const slugify = (str) =>
    str
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");

    const productId = product._id ? product._id : slugify(product.name);

  return (
    product && (
      <div
        onClick={() => {
          if (product.inStock) {
            navigate(
              `/products/${product.category.toLowerCase()}/${productId}`
            );
            scrollTo(0, 0);
          }
        }}
        className={`border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white w-full relative ${
          !product.inStock ? 'opacity-75' : ''
        }`}
      >
        {!product.inStock && (
          <div className="absolute inset-0 bg-gray-200/80 flex items-center justify-center z-10 rounded-md">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Out of Stock
            </span>
          </div>
        )}
        <div className="group cursor-pointer flex items-center justify-center px-2">
          <img
            className={`group-hover:scale-105 transition max-w-26 md:max-w-36 ${
              !product.inStock ? 'grayscale' : ''
            }`}
            src={getImageUrl(product.image[0])}
            alt={product.name}
          />
        </div>
        <div className="text-gray-500/60 text-sm">
          <p>{product.category}</p>
          <p className="text-gray-700 font-medium text-lg truncate w-full">
            {product.name}
          </p>
          <div className="flex items-center gap-0.5">
            {Array(5)
              .fill("")
              .map((_, i) => (
                <img
                  key={i}
                  src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  alt=""
                  className="w-3 md:w-3.5"
                />
              ))}
            <p>(4 )</p>
          </div>
          <div className="flex items-end justify-between mt-3">
            <p className="md:text-xl text-base font-medium text-primary">
              {currency}
              {product.offerPrice}{" "}
              <span className="text-gray-500/60 md:text-sm text-xs line-through">
                {currency}
                {product.price}
              </span>
            </p>
            <div
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="text-primary"
            >
              {!product.inStock ? (
                <button
                  className="flex items-center justify-center gap-1 bg-gray-300 text-gray-500 md:w-[80px] w-[64px] h-[34px] rounded font-medium cursor-not-allowed"
                  disabled
                >
                  Unavailable
                </button>
              ) : !cartItems[product._id] ? (
                <button
                  className="flex items-center justify-center gap-1 bg-primary/10 border border-primary/40  md:w-[80px] w-[64px] h-[34px] rounded font-medium cursor-pointer"
                  onClick={() => addToCart(product._id)}
                >
                  <img src={assets.cart_icon} />
                  Add
                </button>
              ) : (
                <div className="flex items-center justify-center gap-2 md:w-20 w-16 h-[34px] bg-primary/25 rounded select-none">
                  <button
                    onClick={() => removeFromCart(product._id)}
                    className="cursor-pointer text-md px-2 h-full"
                  >
                    -
                  </button>
                  <span className="w-5 text-center">
                    {cartItems[product._id]}
                  </span>
                  <button
                    onClick={() => addToCart(product._id)}
                    className="cursor-pointer text-md px-2 h-full"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ProductCard;
