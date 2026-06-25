export const initialState = {
    products: [],
    loading: false,
    cart: [],
    favourites: [],
};

export const methods = Object.freeze({
    setProducts: "SET_PRODUCTS",

    addToCart: "ADD_TO_CART",
    removeFromCart: "REMOVE_FROM_CART",
    incrementQty: "INCREMENT_QTY",
    decrementQty: "DECREMENT_QTY",
    clearCart: "CLEAR_CART",

    addToFavourite: "ADD_TO_FAVOURITE",
    removeFromFavourite: "REMOVE_FROM_FAVOURITE",
    clearFavourite: "CLEAR_FAVOURITE",
});

export default function shopReducer(state, action) {
    switch (action.type) {
        case methods.setProducts: {
            // Backend se jo products aaye, unko state me save kar do
            const products = action.payload;
            return { ...state, products };
        }

        case methods.addToCart: {
            // Payload me poora product aata hai
            const product = action.payload;

            // Check karo cart me same product already hai ya nahi
            const itemInCart = state.cart.find(
                (item) => item.id === product.id
            );

            if (itemInCart) {
                // Agar already hai, toh qty +1 kar do
                const updatedCart = state.cart.map((item) => {
                    if (item.id === product.id) {
                        return { ...item, qty: item.qty + 1 };
                    }
                    return item;
                });

                return { ...state, cart: updatedCart };
            }

            // Agar nahi hai, toh new item add karo qty=1 ke saath
            const newItem = { ...product, qty: 1 };
            const updatedCart = [...state.cart, newItem];

            return { ...state, cart: updatedCart };
        }

        case methods.incrementQty: {
            // Payload me sirf product id aata hai
            const id = action.payload;

            // Jis item ki id match kare, uski qty +1
            const updatedCart = state.cart.map((item) => {
                if (item.id === id) {
                    return { ...item, qty: item.qty + 1 };
                }
                return item;
            });

            return { ...state, cart: updatedCart };
        }

        case methods.decrementQty: {
            // Payload me sirf product id aata hai
            const id = action.payload;

            // Pehle item dhundho cart me
            const itemInCart = state.cart.find((item) => item.id === id);

            // Agar item hi nahi mila, state same return
            if (!itemInCart) return state;

            // Agar qty 1 hai, toh minus karne pe remove kar do
            if (itemInCart.qty === 1) {
                const updatedCart = state.cart.filter((item) => item.id !== id);
                return { ...state, cart: updatedCart };
            }

            // Agar qty > 1 hai, toh qty -1 kar do
            const updatedCart = state.cart.map((item) => {
                if (item.id === id) {
                    return { ...item, qty: item.qty - 1 };
                }
                return item;
            });

            return { ...state, cart: updatedCart };
        }

        case methods.removeFromCart: {
            // Payload me id aata hai, us item ko cart se hata do
            const id = action.payload;
            const updatedCart = state.cart.filter((item) => item.id !== id);
            return { ...state, cart: updatedCart };
        }

        case methods.clearCart: {
            // Pura cart empty kar do
            return { ...state, cart: [] };
        }

        case methods.addToFavourite: {
            // Payload me poora product aata hai
            const product = action.payload;

            // Already favourite me hai kya?
            const alreadyAdded = state.favourites.some(
                (p) => p.id === product.id
            );

            // Agar already hai, kuch change nahi
            if (alreadyAdded) return state;

            // Nahi hai toh favourites me add kar do
            const updatedFavourites = [...state.favourites, product];
            return { ...state, favourites: updatedFavourites };
        }

        case methods.removeFromFavourite: {
            // Payload me id aata hai, us product ko favourites se remove
            const id = action.payload;
            const updatedFavourites = state.favourites.filter(
                (p) => p.id !== id
            );
            return { ...state, favourites: updatedFavourites };
        }

        case methods.clearFavourite: {
            // Puri favourites list empty kar do
            return { ...state, favourites: [] };
        }

        default:
            // Agar action type match nahi hua, toh same state return
            return state;
    }
}
