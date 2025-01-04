import React, { Suspense, lazy } from "react";
import {
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";
import ApiContext from "./components/baseapi/BaseApi";
import RootLayout from "./layouts/RootLayout";
import CategoryShop from "./components/shop/CategoryShop";

// Lazy load components
const Home = lazy(() => import("./pages/Home"));
const Header = lazy(() => import("./components/shared/header/Header"));
const Footer = lazy(() => import("./components/shared/footer/Footer"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Shop = lazy(() => import("./pages/Shop"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const TermsCondition = lazy(() => import("./pages/TermsCondition"));
const Faq = lazy(() => import("./pages/Faq"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const ShopLayouts = lazy(() => import("./layouts/ShopLayouts"));
const Checkout = lazy(() => import("./pages/Checkout"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const BrandShop = lazy(() => import("./components/shop/BrandShop"));
const Subcategory = lazy(() => import("./components/shop/Subcategory"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const ShippingRates = lazy(() => import("./pages/ShippingRates"));
const DeliveryInfo = lazy(() => import("./pages/DeliveryInfo"));
const RefundsAndReplacements = lazy(() =>
  import("./pages/RefundsAndReplacements")
);
const MegaSale = lazy(() => import("./components/shop/MegaSale"));
const LatestSale = lazy(() => import("./components/shop/LatestSale"));
const OfferSale = lazy(() => import("./components/shop/OfferSale"));

// const baseApi = "http://localhost:8000/api/v1";
const baseApi = "https://myserver.khatizmart.com/api/v1";




const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route
        index
        element={
          <Suspense fallback={<div></div>}>
            <Helmet>
              <title>Khatiz Mart</title>
              <meta
                name="Khatiz Mart"
                content="Explore a wide range of the latest gadgets and electronics at Khatiz Mart. From cutting-edge smartphones to high-performance laptops and accessories, we bring technology to your fingertips at unbeatable prices!"
              />
              <meta
                name="keywords"
                content="Khatiz Mart, Khatiz Martbd, Bd Khatiz Mart, Gadgets in Bangladesh, Online electronics shopping, Latest gadgets, Affordable tech products, Smartphones Bangladesh, Laptops online, High-performance gadgets, Tech accessories, Home delivery gadgets, Exclusive gadget deals, Smart devices, Innovative electronics, Tech essentials, Bangladeshi online store, Electronics shopping Bangladesh"
              />
              <link rel="canonical" href="/" />
            </Helmet>
            <Home />
          </Suspense>
        }
      />
      <Route
        path="shop"
        element={
          <Suspense fallback={<div></div>}>
            <ShopLayouts />
          </Suspense>
        }
      >
        <Route
          index
          element={
            <Suspense fallback={<div></div>}>
              <Helmet>
                <title>Shop Page - Khatiz Mart</title>
                <meta
                  name="description"
                  content="Discover the latest gadgets and electronics at Khatiz Mart! From innovative gadgets, accessories, and unbeatable prices, explore a world of technology tailored to your needs. order now!"
                />
                <meta
                  name="keywords"
                  content="Khatiz Mart, Khatiz Martbd, Bd Khatiz Mart, Gadgets in Bangladesh, Online electronics shopping, Latest gadgets, Affordable tech products, Smartphones Bangladesh, Laptops online, High-performance gadgets, Tech accessories, Home delivery gadgets, Exclusive gadget deals, Smart devices, Innovative electronics, Tech essentials, Bangladeshi online store, Electronics shopping Bangladesh"
                />
                <link rel="canonical" href="/shop" />
              </Helmet>
              <Shop />
            </Suspense>
          }
        />
        <Route
          path="mega-sale"
          element={
            <Suspense fallback={<div></div>}>
              <Helmet>
                <title>Mega Sale - Khatiz Mart</title>
                <meta
                  name="description"
                  content="Don't miss Khatiz Mart's Mega Sale! Enjoy massive discounts on top gadgets, electronics, smartphones, and accessories. Shop now for the best deals!"
                />
                <meta
                  name="keywords"
                  content="Khatiz Mart, Mega Sale, Electronics Sale, Gadgets, Smartphones, Discounted Tech, Online Shopping, Best Deals, Limited Time Offers"
                />
                <link rel="canonical" href="/mega-sale" />
              </Helmet>
              <MegaSale />
            </Suspense>
          }
        />
        <Route
          path="latest-sale"
          element={
            <Suspense fallback={<div></div>}>
              <LatestSale />
            </Suspense>
          }
        />
        <Route
          path="offer-sale"
          element={
            <Suspense fallback={<div></div>}>
              <Helmet>
                <title>Exclusive Offer Sale - Khatiz Mart</title>
                <meta
                  name="description"
                  content="Don't miss out on our exclusive offer sale at Khatiz Mart! Get the best deals on gadgets, electronics, and accessories at unbeatable prices."
                />
                <meta
                  name="keywords"
                  content="Khatiz Mart, Offer Sale, Electronics, Gadgets, Discounts, Special Offers, Limited Time Sale, Online Shopping, Best Deals"
                />
                <link rel="canonical" href="/offer-sale" />
              </Helmet>
              <OfferSale />
            </Suspense>
          }
        />
        <Route
          path="category/:categoryId/:title"
          element={
            <Suspense fallback={<div></div>}>
              <CategoryShop />
            </Suspense>
          }
        />
        <Route
          path="subcategory/:subcategoryId/:title"
          element={
            <Suspense fallback={<div></div>}>
              <Subcategory />
            </Suspense>
          }
        />
        <Route
          path="brand/:brandId/:title"
          element={
            <Suspense fallback={<div></div>}>
              <BrandShop />
            </Suspense>
          }
        />
      </Route>
      <Route
        path="about"
        element={
          <Suspense fallback={<div></div>}>
            <Helmet>
              <title>About Us - Khatiz Mart</title>
              <meta
                name="description"
                content="Learn more about Khatiz Mart, a leading provider of gadgets and electronics in Bangladesh. Our mission is to bring the best technology to your fingertips with unbeatable prices and exceptional customer service."
              />
              <meta
                name="keywords"
                content="Khatiz Mart, About Us, Gadgets, Electronics, Tech Store, Bangladesh, Innovative Tech, Affordable Gadgets, Electronics Shopping"
              />
              <link rel="canonical" href="/about" />
            </Helmet>
            <About />
          </Suspense>
        }
      />
      <Route
        path="contact"
        element={
          <Suspense fallback={<div></div>}>
            <Helmet>
              <title>Contact Us - Khatiz Mart</title>
              <meta
                name="description"
                content="Get in touch with Khatiz Mart for inquiries, support, or feedback. Our customer service team is here to assist you with all your gadget and electronics needs."
              />
              <meta
                name="keywords"
                content="Khatiz Mart, Contact Us, Customer Service, Support, Inquiries, Electronics, Gadgets, Tech Store, Bangladesh"
              />
              <link rel="canonical" href="/contact" />
            </Helmet>
            <Contact />
          </Suspense>
        }
      />
      <Route
        path="terms-condition"
        element={
          <Suspense fallback={<div></div>}>
            <TermsCondition />
          </Suspense>
        }
      />
      {/* <Route
        path="faq"
        element={
          <Suspense fallback={<div></div>}>
            <Faq />
          </Suspense>
        }
      /> */}
      <Route
        path="cart"
        element={
          <Suspense fallback={<div></div>}>
            <Cart />
          </Suspense>
        }
      />
      <Route
        path="productdetail/:slug/:id"
        element={
          <Suspense fallback={<div></div>}>
            <ProductDetail />
          </Suspense>
        }
      />
      <Route
        path="checkout"
        element={
          <Suspense fallback={<div></div>}>
            <Checkout />
          </Suspense>
        }
      />
      <Route
        path="thankyou"
        element={
          <Suspense fallback={<div></div>}>
            <ThankYou />
          </Suspense>
        }
      />
      <Route
        path="privacy"
        element={
          <Suspense fallback={<div></div>}>
            <PrivacyPolicy />
          </Suspense>
        }
      />
      <Route
        path="shipingrates-policy"
        element={
          <Suspense fallback={<div></div>}>
            <ShippingRates />
          </Suspense>
        }
      />
      <Route
        path="delivery-info"
        element={
          <Suspense fallback={<div></div>}>
            <DeliveryInfo />
          </Suspense>
        }
      />
      <Route
        path="refund-replace"
        element={
          <Suspense fallback={<div></div>}>
            <RefundsAndReplacements />
          </Suspense>
        }
      />
      <Route
        path="*"
        element={
          <Suspense fallback={<div></div>}>
            <NotFound />
          </Suspense>
        }
      />
    </Route>
  )
);

function App() {
  return (
    <HelmetProvider>
      <ApiContext.Provider value={baseApi}>
        <RouterProvider router={router} />
      </ApiContext.Provider>
    </HelmetProvider>
  );
}

export default App;
