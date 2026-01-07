import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/sections/Header";
import { Footer } from "@/sections/Footer";
import { HomePage } from "@/pages/HomePage";
import { CatalogPage } from "@/pages/CatalogPage";
import { ContactPage } from "@/pages/ContactPage";
import { ProductAuthenticationPage } from "@/pages/ProductAuthenticationPage";
import { CodeGeneratorPage } from "@/pages/CodeGeneratorPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { AdminAccessPage } from "@/pages/AdminAccessPage";

export const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col font-sans">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/verify" element={<ProductAuthenticationPage />} />

            {/* Página de acesso */}
            <Route path="/admin/access" element={<AdminAccessPage />} />

            {/* Rotas protegidas */}
            <Route
              path="/admin/codes"
              element={
                <ProtectedRoute>
                  <CodeGeneratorPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/generated"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};
