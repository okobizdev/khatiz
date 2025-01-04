import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import Containar from "../../layouts/Containar";
// import NewProductItem from "../productitem/ProductItem";
import { Link } from "react-router-dom";
import ApiContext from "../baseapi/BaseApi";
import Reveal from "../../animation/Reveal";
import { motion } from "framer-motion";
import NewProductItem from "../productitem/NewProductItem";

const SaleFeature = () => {
  const baseApi = useContext(ApiContext); // Use context for base API URL
  const filterlist = [
    { name: "Featured", active: true },
    { name: "On Sale", active: false },
    { name: "Most Viewed", active: false },
  ];

  const apiUrls = {
    Featured: `${baseApi}/option`, // All products
    "On Sale": `${baseApi}/option?sort=saleNumber`, // Products on sale
    "Most Viewed": `${baseApi}/option?sort=visitCount`, // Most viewed products
  };

  const [select, setSelect] = useState(filterlist);
  const [currentList, setCurrentList] = useState([]);

  useEffect(() => {
    fetchData("Featured");
  }, []);

  const fetchData = async (filterName) => {
    const apiUrl = apiUrls[filterName] || apiUrls["Featured"];
    try {
      const response = await axios.get(apiUrl);
      const fetchedProducts = response.data.data.doc; // Adjust according to API response structure

      // Remove duplicates based on product ID
      const uniqueProducts = [];
      const seenProductIds = new Set();
      fetchedProducts.forEach((item) => {
        if (!seenProductIds.has(item?.product?._id)) {
          seenProductIds.add(item?.product?._id);
          uniqueProducts.push(item);
        }
      });

      // Collect all sizes for each product
      const productsWithSizes = uniqueProducts.map((product) => {
        const sizes = product.variant?.sizes || [];
        return {
          ...product,
          sizes, // Add sizes to the product object if needed
        };
      });

      setCurrentList(productsWithSizes.reverse().slice(0, 12));
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleSelect = (name) => {
    const updatedList = select.map((item) =>
      item.name === name
        ? { ...item, active: true }
        : { ...item, active: false }
    );
    setSelect(updatedList);
    fetchData(name);
  };
  // console.log(".........pppp", currentList);

  return (
    <>
      {currentList.length > 0 && (
        <Reveal>
          <div className="pt-14 lg:pt-20 font-inter">
            <Containar>
              <h2 className="text-center text-[16px] lg:text-[18px] text-gray-800 font-semibold uppercase">
                Featured Products
              </h2>
              <div className="mt-6 w-full flex justify-center border p-5">
                <ul className="flex gap-x-10 lg:gap-x-20">
                  {select.map((item, index) => (
                    <motion.li
                      key={index}
                      onClick={() => handleSelect(item?.name)}
                      className={`${
                        item.active
                          ? "bg-primary text-white px-3 py-1 cursor-pointer uppercase text-sm"
                          : "bg-white px-3 py-1 cursor-pointer text-sm"
                      }`}
                    >
                      {item?.name}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-y-5 mt-12 lg:mt-14">
                {currentList.map((item, index) => (
                  <NewProductItem
                    key={item?._id}
                    product={item}
                    image={item?.product?.photos}
                    id={item?.product?._id}
                    subtitle={item?.brand?.title}
                    title={item?.product?.name}
                    categoryId={item?.category?._id}
                    brandId={item?.brand?._id}
                    brandName={item?.brand?.title}
                    categoryName={item?.category?.title}
                    discount={item?.discountValue}
                    discountType={item?.discountType}
                    discountPercent={item?.discountPercent}
                    priceAfterDiscount={item?.salePrice}
                    offerprice={item?.price - item?.discount}
                    freeShipping={item?.freeShipping}
                    regularprice={item?.price}
                    stock={item?.stock}
                  />
                ))}
              </div>

              <div className="flex justify-center">
                <p
                  to={"/shop"}
                  className="mt-12 px-6 text-sm py-2 hover:opacity-60 cursor-pointer font-medium  bg-gray-900 text-white transition-all ease-linear duration-200"
                >
                  Show All
                </p>
              </div>
            </Containar>
          </div>
        </Reveal>
      )}
    </>
  );
};

export default SaleFeature;
