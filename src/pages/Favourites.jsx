import { useContext } from "react";
import { ShopContext } from "../context/shopContext";
import { methods } from "../reducer/shopReducer";
import { toast } from "react-toastify";

export default function FavouritesPage() {
    const { state, dispatch } = useContext(ShopContext);

    const removeFromFavourite = (id) => {
        dispatch({ type: methods.removeFromFavourite, payload: id });
        toast.info("Removed from favourites 🤍");
    };

    const clearFavourite = () => {
        if (state.favourites.length === 0) {
            toast.info("No favourites to clear 😅");
            return;
        }
        dispatch({ type: methods.clearFavourite });
        toast.success("Favourites cleared ✅");
    };

    const addToCart = (product) => {
        dispatch({ type: methods.addToCart, payload: product });
        toast.success("Added to cart 🛒");
    };

    const styles = {
        wrapper: "p-5",
        heading: "text-2xl font-bold mb-4",
        emptyText: "text-gray-600",
        topBar: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5",
        clearBtn:
            "w-fit border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition",
        listFlex: "flex flex-wrap gap-6",
        cardWrap: "w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)]",
        card: "bg-white rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden border-2 border-blue-500 flex flex-col",
        imgBox: "relative",
        img: "w-full h-48 object-cover",
        favBtn: "absolute top-3 right-3 text-2xl bg-white/80 hover:bg-white rounded-full px-2 py-1 transition",
        content: "p-4 flex flex-col flex-1",
        name: "text-lg font-semibold text-gray-900 line-clamp-2",
        price: "mt-2 text-blue-600 font-bold text-lg",
        addBtn: "mt-2 w-full bg-blue-600 text-white py-2 rounded-xl font-semibold hover:bg-blue-700 transition",
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.topBar}>
                <h2 className={styles.heading}>Favourites</h2>

                {/* ✅ always visible */}
                <button onClick={clearFavourite} className={styles.clearBtn}>
                    Clear Favourites
                </button>
            </div>

            {/* ✅ favourites count is always visible if you want */}
            {/* <p className="text-gray-700 mb-4">
        <span className="font-semibold">Total Favourites:</span>{" "}
        {state.favourites.length}
      </p> */}

            {state.favourites.length === 0 ? (
                <p className={styles.emptyText}>No favourite items yet.</p>
            ) : (
                <div className={styles.listFlex}>
                    {state.favourites.map((p) => (
                        <div key={p.id} className={styles.cardWrap}>
                            <div className={styles.card}>
                                <div className={styles.imgBox}>
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className={styles.img}
                                    />

                                    <button
                                        onClick={() =>
                                            removeFromFavourite(p.id)
                                        }
                                        className={styles.favBtn}
                                        title="Remove Favourite"
                                    >
                                        ❤️
                                    </button>
                                </div>

                                <div className={styles.content}>
                                    <h4 className={styles.name}>{p.name}</h4>

                                    <p className={styles.price}>
                                        ₹ {Number(p.price).toFixed(2)}
                                    </p>

                                    <button
                                        onClick={() => addToCart(p)}
                                        className={styles.addBtn}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
