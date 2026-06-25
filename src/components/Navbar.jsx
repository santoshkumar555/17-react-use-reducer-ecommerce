import { NavLink, useNavigate } from "react-router-dom";
import { FiLogOut, FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { ShopContext } from "../context/shopContext";
import { toast } from "react-toastify";

export default function Navbar() {
    const navigate = useNavigate();
    const { state } = useContext(ShopContext);

    // Cart ka total qty nikalna (badge me dikhega)
    const getCartTotalQty = (cart) =>
        cart.reduce((sum, item) => sum + item.qty, 0);

    // Cart count (total items quantity)
    const cartCount = getCartTotalQty(state.cart);

    // User login hai ya nahi (sessionStorage se check)
    const isLoggedIn = Boolean(sessionStorage.getItem("authToken"));

    // Tailwind classes ko ek jagah maintain kar rahe hain (clean code)
    const classes = {
        wrapper:
            "flex justify-between items-center px-6 py-4 bg-blue-600 text-white",
        brand: "text-xl font-bold",
        right: "flex items-center gap-8",
        linkBase: "transition hover:opacity-90",
        linkActive: "font-bold underline underline-offset-4 text-black",
        linkInactive: "font-normal text-white/90 no-underline",
        cartLink:
            "relative inline-flex items-center transition hover:opacity-90",
        cartIcon: "text-2xl",
        badge: "absolute -top-2 -right-2 min-w-4.5 h-4.5 px-1 rounded-full bg-white text-blue-600 text-[11px] font-bold leading-4.5 text-center shadow",
        logoutBtn:
            "inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm hover:bg-white/20 transition",
    };

    // Normal links ke liye active/inactive styling
    const navLinkClass = ({ isActive }) =>
        `${classes.linkBase} ${
            isActive ? classes.linkActive : classes.linkInactive
        }`;

    // Cart link ke liye active/inactive styling
    const cartLinkClass = ({ isActive }) =>
        `${classes.cartLink} ${
            isActive ? classes.linkActive : classes.linkInactive
        }`;

    // Logout pe token remove + login page pe redirect + toast
    const handleLogout = () => {
        sessionStorage.removeItem("authToken");
        toast.success("Logged out successfully ✅");
        navigate("/login");
    };

    return (
        <div className={classes.wrapper}>
            {/* Brand / Logo */}
            <NavLink to="/home" className={classes.brand}>
                MiniShop
            </NavLink>

            <div className={classes.right}>
                {/* Products page link */}
                <NavLink to="/products" className={navLinkClass}>
                    Products
                </NavLink>

                {/* Favourites page link */}
                <NavLink to="/favourites" className={navLinkClass}>
                    Favourites
                </NavLink>

                {/* Cart page link + badge */}
                <NavLink to="/cart" className={cartLinkClass}>
                    <FiShoppingCart className={classes.cartIcon} />

                    {/* Badge tabhi dikhe jab count > 0 */}
                    {cartCount > 0 && (
                        <span className={classes.badge}>
                            {cartCount > 99 ? "99+" : cartCount}
                        </span>
                    )}
                </NavLink>

                {/* Logout button sirf tab dikhe jab user logged in ho */}
                {isLoggedIn && (
                    <button
                        type="button"
                        onClick={handleLogout}
                        className={classes.logoutBtn}
                    >
                        <FiLogOut />
                        Logout
                    </button>
                )}
            </div>
        </div>
    );
}
