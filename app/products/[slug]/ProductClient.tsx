'use client';
import { useDispatch } from "react-redux";
import { Button } from "@/components/ui/button";
import { addToCart } from "@/store/cartSlice";
import Image from "next/image";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductClient = ({ product }: { product: any }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        quantity: 1,
        oneQuantityPrice: product.price,
        attributes: {
          price: product.price,
          ...product,
        },
        ...product,
      })
    );
    notify();
  };

  const notify = () => {
    toast.success("Success. Check your cart!", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
    });
};

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
           <ToastContainer />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold tracking-tight">{product.title}</h1>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
          <p className="text-2xl font-semibold text-gray-800">
            Product Price: ${product.price}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Rating:</span>
            <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
          </div>
          <div className="flex gap-4 pt-4">
            <Button variant="default" className="px-6 py-2 text-base" onClick={handleAddToCart}>
              Add to Cart
            </Button>
            <Button variant="secondary" className="px-6 py-2 text-base">
              Buy Now
            </Button>
          </div>
        </div>

        <div className="relative w-full h-[500px] overflow-hidden">
          <div className="flex flex-col gap-6 h-full">
            {product.images.map((img: string, idx: number) => (
              <div key={idx} className="flex-shrink-0">
                <Image
                  src={img}
                  alt={`${product.title} ${idx + 1}`}
                  width={500}
                  height={300}
                  className="rounded-2xl shadow-lg object-cover w-full h-full transition-transform duration-300 ease-in-out transform hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductClient;
