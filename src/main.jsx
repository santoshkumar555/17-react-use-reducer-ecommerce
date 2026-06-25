import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter as Router } from "react-router-dom";
import { ShopProvider } from "./context/shopContext.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Router>
            <ShopProvider>
                <App />
            </ShopProvider>
        </Router>
    </StrictMode>
);
