import { toast } from "react-toastify";

export default function ProductCard({
    product,
    isFav,
    onToggleFavourite,
    onAddToCart,
}) {
    const classes = {
        card: "w-full bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 relative border border-gray-200",
        favBtn: "absolute top-3 right-3 text-2xl bg-white/80 hover:bg-white rounded-full px-2 py-1 transition",
        img: "w-full h-48 object-cover",
        body: "p-4 flex flex-col",
        title: "text-lg font-semibold text-gray-800 mb-2 line-clamp-2",
        price: "text-blue-600 font-bold text-lg mb-4",
        addBtn: "mt-auto w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition-colors font-semibold",
    };

    const toggleFavourite = () => {
        onToggleFavourite(product);
        toast[isFav ? "info" : "success"](
            isFav ? "Removed from favourites 🤍" : "Added to favourites ❤️"
        );
    };

    const handleAddToCart = () => {
        onAddToCart(product);
        toast.success("Added to cart 🛒");
    };

    return (
        <div className={classes.card}>
            <button
                onClick={toggleFavourite}
                className={classes.favBtn}
                title="Toggle Favourite"
            >
                {isFav ? "❤️" : "🤍"}
            </button>

            <img
                src={product.image}
                alt={product.name}
                className={classes.img}
            />

            <div className={classes.body}>
                <h2 className={classes.title}>{product.name}</h2>

                <p className={classes.price}>
                    ₹ {Number(product.price).toFixed(2)}
                </p>

                <button onClick={handleAddToCart} className={classes.addBtn}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
