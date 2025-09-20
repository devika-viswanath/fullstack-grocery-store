import toast from "react-hot-toast";
import { useAppContext } from "../../context/AppContext";
import { getImageUrl } from "../../utils/imageUtils";

const ProductList = () => {
  const { currency, products, axios ,fetchProducts } = useAppContext();

  const toggleStock = async (id, inStock) => {
    try {
      // Show loading state
      toast.loading(inStock ? "Enabling stock..." : "Marking out of stock...");
      
      const { data } = await axios.post("/api/product/stock", { id, inStock });
      
      // Dismiss loading toast
      toast.dismiss();
      
      if (data.success) {
        fetchProducts(); // Refresh product list after stock change
        toast.success(
          inStock 
            ? "Product is now in stock and available to customers" 
            : "Product marked as out of stock and hidden from customers"
        );
      } else { 
        toast.error(data.msg);
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to update stock status: " + error.message);
      console.error("Stock update error:", error);
    }
  };

  return (
    <div className="no-scrollbar flex-1  h-[95vh] overflow-y-scroll flex flex-col justify-between ">
      <div className="w-full md:p-10 p-4 ">
        <div className="flex flex-col gap-2 pb-4">
          <h2 className="text-lg font-medium">All Products</h2>
        </div>
        <div className="flex flex-col items-center max-w-4xl w-full overflow-hidden rounded-md bg-white border border-gray-500/20">
          <table className="md:table-auto table-fixed w-full overflow-hidden">
            <thead className="text-gray-900 text-sm text-left">
              <tr>
                <th className="px-4 py-3 font-semibold truncate">Product</th>
                <th className="px-4 py-3 font-semibold truncate">Category</th>
                <th className="px-4 py-3 font-semibold truncate hidden md:block">
                  Selling Price
                </th>
                <th className="px-4 py-3 font-semibold truncate">Stock Status</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-500">
              {products.map((product) => (
                <tr key={product._id} className="border-t border-gray-500/20">
                  <td className="md:px-4 pl-2 md:pl-4 py-3 flex items-center space-x-3 truncate">
                    <div className="border border-gray-300 rounded overflow-hidden">
                      <img
                        src={getImageUrl(product.image[0])}
                        alt="Product"
                        className="w-16"
                      />
                    </div>
                    <span className="truncate max-sm:hidden w-full">
                      {product.name}
                    </span>
                  </td>
                  <td className="px-4 py-3">{product.category}</td>
                  <td className="px-4 py-3 max-sm:hidden">
                    {currency}
                    {product.offerPrice}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <label className="relative inline-flex items-center cursor-pointer text-gray-900">
                        <input
                          onChange={() => toggleStock(product._id, !product.inStock)}
                          checked={product.inStock}
                          type="checkbox"
                          className="sr-only peer"
                        />
                        <div className="w-12 h-7 bg-slate-300 rounded-full peer peer-checked:bg-green-500 transition-colors duration-200"></div>
                        <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
                      </label>
                      <span className={`text-sm font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default ProductList;
