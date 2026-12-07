
import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import Layout from "./components/Layout.jsx";

import InventoryPage from "./pages/InventoryPage.jsx";
import LegoDetails from "./pages/LegoDetails.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>

                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route element={<ProtectedRoute />}>
                <Route
                    path="/"
                    element={<InventoryPage />}
                />

                <Route
                    path="/legoSets/:id"
                    element={<LegoDetails />}
                />

                </Route>

                <Route
                    path="/despre"
                    element={<AboutPage />}
                />

                <Route
                    path="*"
                    element={<NotFoundPage />}
                />

            </Route>
        </Routes>
    );
}
