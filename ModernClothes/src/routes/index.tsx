import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { PageContainer } from "../components/common/PageContainer";
import { ProductGridSkeleton, Skeleton } from "../components/ui/Skeleton";

const Home = lazy(() => import("../pages/Home/Home"));
const Shop = lazy(() => import("../pages/Shop/Shop"));
const Collections = lazy(() => import("../pages/Collections/Collections"));
const CollectionDetail = lazy(() => import("../pages/Collections/CollectionDetail"));
const ProductDetail = lazy(() => import("../pages/ProductDetail/ProductDetail"));
const Cart = lazy(() => import("../pages/Cart/Cart"));
const Checkout = lazy(() => import("../pages/Checkout/Checkout"));
const Wishlist = lazy(() => import("../pages/Wishlist/Wishlist"));
const About = lazy(() => import("../pages/About/About"));
const Contact = lazy(() => import("../pages/Contact/Contact"));
const NotFound = lazy(() => import("../pages/NotFound"));

function PageFallback() {
  return (
    <PageContainer className="py-10">
      <Skeleton className="mb-6 h-6 w-40" />
      <Skeleton className="mb-10 h-12 w-2/3 max-w-lg" />
      <ProductGridSkeleton />
    </PageContainer>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="collections" element={<Collections />} />
          <Route path="collections/:id" element={<CollectionDetail />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
