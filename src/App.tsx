import { Route, Routes } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { WhatsappFloatButton } from "./components/WhatsappFloatButton";
import { ScrollToTop } from "./components/ScrollToTop";
import { OrderProvider } from "./context/OrderContext";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./features/catalog/CatalogPage";
import { OrderPage } from "./features/order/OrderPage";

function App() {
  return (
    <OrderProvider>
      <div className="flex min-h-screen flex-col">
        <ScrollToTop />
        <Header />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalogo" element={<CatalogPage />} />
            <Route path="/pedido" element={<OrderPage />} />
          </Routes>
        </div>

        <Footer />
        <WhatsappFloatButton />
      </div>
    </OrderProvider>
  );
}

export default App;
