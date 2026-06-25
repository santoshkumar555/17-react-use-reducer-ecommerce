import { useEffect, useContext } from "react";
import newAxios from "../utils/axiosInstance";
import { ShopContext } from "../context/shopContext";
import { methods } from "../reducer/shopReducer";
import ProductCard from "../components/ProductCard";

export default function Products() {
    const { state, dispatch } = useContext(ShopContext);

    useEffect(() => {
        newAxios.get("/product").then((res) => {
            dispatch({ type: methods.setProducts, payload: res.data });
        });
    }, [dispatch]);

    const addToCart = (product) =>
        dispatch({ type: methods.addToCart, payload: product });

    const toggleFavourite = (product) => {
        const isFav = state.favourites.some((p) => p.id === product.id);

        dispatch({
            type: isFav
                ? methods.removeFromFavouriteem
                : methods.addToFavourite,
            payload: isFav ? product.id : product,
        });
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Products Page</h1>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <div className="text-gray-700">
                    <span className="font-semibold">Total Products:</span>{" "}
                    {state.products.length}
                    <span className="mx-2">|</span>
                    <span className="font-semibold">
                        Total Favourites:
                    </span>{" "}
                    {state.favourites.length} <span className="ml-1">❤️</span>
                </div>
            </div>

            <div className="flex flex-wrap justify-start gap-6">
                {state.products.map((product) => {
                    const isFav = state.favourites.some(
                        (p) => p.id === product.id
                    );

                    return (
                        <div
                            key={product.id}
                            className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                        >
                            <ProductCard
                                product={product}
                                isFav={isFav}
                                onToggleFavourite={toggleFavourite}
                                onAddToCart={addToCart}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
