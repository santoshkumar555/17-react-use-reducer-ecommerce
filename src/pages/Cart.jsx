import { useContext } from "react";
import { ShopContext } from "../context/shopContext";
import { methods } from "../reducer/shopReducer";
import { toast } from "react-toastify";
import { FiTrash2 } from "react-icons/fi";

export default function CartPage() {
    const { state, dispatch } = useContext(ShopContext);

    const totalProducts = state.cart.length;

    const totalQty = state.cart.reduce(
        (sum, item) => sum + Number(item.qty || 0),
        0
    );

    const totalPrice = state.cart
        .reduce((sum, item) => sum + Number(item.price) * item.qty, 0)
        .toFixed(2);

    const incrementQty = (id) => {
        dispatch({ type: methods.incrementQty, payload: id });
        toast.info("Quantity increased ➕");
    };

    const decrementQty = (id) => {
        const item = state.cart.find((i) => i.id === id);

        dispatch({ type: methods.decrementQty, payload: id });

        // if qty was 1, item will be removed
        if (item && Number(item.qty) === 1)
            toast.info("Item removed from cart 🗑️");
        else toast.info("Quantity decreased ➖");
    };

    const removeFromCart = (id) => {
        dispatch({ type: methods.removeFromCart, payload: id });
        toast.info("Removed from cart 🗑️");
    };

    const clearCart = () => {
        if (state.cart.length === 0) {
            toast.info("Cart is already empty 😅");
            return;
        }
        dispatch({ type: methods.clearCart });
        toast.success("Cart cleared ✅");
    };

    const styles = {
        wrapper: "p-5",
        topBar: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4",
        summaryText: "text-base",
        divider: "mx-2",
        clearBtn:
            "w-fit border-2 border-blue-600 text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition",
        heading: "text-2xl font-bold mb-4",
        emptyText: "text-gray-600",
        listGrid: "grid gap-3",
        card: "flex gap-3 border border-gray-200 rounded-xl p-3 items-stretch",
        imgClass: "w-20 h-20 object-cover rounded-lg flex-shrink-0",
        midCol: "flex-1 flex flex-col justify-center",
        title: "text-lg font-semibold mb-3",
        qtyRow: "flex items-center gap-3 text-lg",
        qtyBtn: "w-10 h-10 rounded-lg border border-gray-300 font-bold text-xl hover:bg-gray-100 transition",
        qtyNum: "min-w-7 text-center font-bold",
        rightCol: "flex flex-col items-end justify-between min-w-[110px]",
        price: "text-lg font-bold whitespace-nowrap",
        delBtn: "text-2xl hover:scale-110 transition",
        note: "mt-5 text-gray-600",
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.topBar}>
                <div className={styles.summaryText}>
                    <span className="font-semibold">Total Products:</span>{" "}
                    {totalProducts}
                    <span className={styles.divider}>|</span>
                    <span className="font-semibold">Total Quantity:</span>{" "}
                    {totalQty}
                    <span className={styles.divider}>|</span>
                    <span className="font-semibold">Total Price:</span> ₹{" "}
                    {Number(totalPrice)}
                </div>

                <button onClick={clearCart} className={styles.clearBtn}>
                    Clear Cart
                </button>
            </div>

            <h2 className={styles.heading}>Cart</h2>

            {state.cart.length === 0 ? (
                <p className={styles.emptyText}>Your cart is empty.</p>
            ) : (
                <div className={styles.listGrid}>
                    {state.cart.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <img
                                src={item.image}
                                alt={item.name}
                                className={styles.imgClass}
                            />

                            <div className={styles.midCol}>
                                <h4 className={styles.title}>{item.name}</h4>

                                <div className={styles.qtyRow}>
                                    <button
                                        onClick={() => decrementQty(item.id)}
                                        className={styles.qtyBtn}
                                    >
                                        -
                                    </button>

                                    <span className={styles.qtyNum}>
                                        {Number(item.qty)}
                                    </span>

                                    <button
                                        onClick={() => incrementQty(item.id)}
                                        className={styles.qtyBtn}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            <div className={styles.rightCol}>
                                <div className={styles.price}>
                                    ₹ {Number(item.price)}
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className={styles.delBtn}
                                    title="Remove item"
                                >
                                    <FiTrash2 size={22} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <p className={styles.note}>
                Note: If you press the minus (−) button when the quantity is 1, the item will be removed from the cart — this is standard behavior in most shopping apps.
            </p>
        </div>
    );
}
