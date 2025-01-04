import React from "react";
import { Link } from "react-router-dom";
import Containar from "../../layouts/Containar";
import { socialList } from "../constants";
import ProductItem from "../productitem/ProductItem";
import ProductSections from "./ProductSections";

const AboutInfo = () => {
  return (
    <section>
      <Containar>
        <div className="space-y-10">
          {/* Organic Haven Section */}
          <div className="px-5 py-10 lg:px-20 lg:py-20 bg-gradient-to-b from-green-200 to-gray-200 text-center">
            <h2 className="text-2xl lg:text-4xl font-bold">
              Welcome to Organic Haven
            </h2>
            <p className="mt-4 text-sm lg:text-base leading-relaxed max-w-3xl mx-auto">
              Embrace the essence of nature with Organic Haven, your trusted
              source for healthy, seasonal, and sustainable products. From
              pantry staples to holistic remedies, we curate a diverse selection
              of items that bring the best of nature directly to you.
            </p>
            <ul className="mt-8 space-y-4 text-left max-w-3xl mx-auto">
              <li>
                <strong>Healthy Essentials:</strong> Nutritious and pure, our
                products support a wholesome lifestyle.
              </li>
              <li>
                <strong>Seasonal Delights:</strong> Savor the freshness of
                nature's bounty, handpicked with care.
              </li>
              <li>
                <strong>Glossary Staples:</strong> Everyday organic essentials
                to stock your kitchen naturally.
              </li>
              <li>
                <strong>Food Masalas:</strong> Flavorful, aromatic spices to
                elevate your culinary creations.
              </li>
              <li>
                <strong>Holistic Medicine:</strong> Traditional remedies crafted
                for your health and balance.
              </li>
              <li>
                <strong>Dried Fish:</strong> Sustainably sourced and
                nutrient-rich, perfect for diverse cuisines.
              </li>
            </ul>
          </div>

          {/* Men's Clothing Section */}
          <div className="px-5 py-10 lg:px-20 lg:py-20 bg-gradient-to-b from-blue-200 to-gray-200 text-center">
            <h2 className="text-2xl lg:text-4xl font-bold">
              Explore Men's Clothing
            </h2>
            <p className="mt-4 text-sm lg:text-base leading-relaxed max-w-3xl mx-auto">
              Discover a versatile collection of men's clothing, tailored to
              suit every style and occasion. Each piece combines premium fabrics
              with impeccable craftsmanship for style and durability.
            </p>
            <ul className="mt-8 space-y-4 text-left max-w-3xl mx-auto">
              <li>
                <strong>T-Shirts:</strong> Comfortable, trendy, and perfect for
                casual wear.
              </li>
              <li>
                <strong>Punjabis:</strong> Traditional and stylish, ideal for
                cultural events and celebrations.
              </li>
              <li>
                <strong>Shirts:</strong> From formal to casual, find the perfect
                fit for any occasion.
              </li>
              <li>
                <strong>Pants:</strong> Versatile styles, including chinos,
                trousers, and jeans.
              </li>
              <li>
                <strong>Jackets:</strong> Stay warm and stylish with our premium
                outerwear.
              </li>
              <li>
                <strong>Hoodies:</strong> Cozy and casual, perfect for everyday
                wear.
              </li>
            </ul>
          </div>

          {/* Women's Clothing Section */}
          <div className="px-5 py-10 lg:px-20 lg:py-20 bg-gradient-to-b from-pink-200 to-gray-200 text-center">
            <h2 className="text-2xl lg:text-4xl font-bold">
              Discover Women's Clothing
            </h2>
            <p className="mt-4 text-sm lg:text-base leading-relaxed max-w-3xl mx-auto">
              Embrace elegance and style with our exquisite collection of
              women's clothing. Designed to celebrate individuality and grace,
              blending tradition with contemporary trends.
            </p>
            <ul className="mt-8 space-y-4 text-left max-w-3xl mx-auto">
              <li>
                <strong>Three-Piece Sets:</strong> Beautifully coordinated
                outfits for a seamless and sophisticated look.
              </li>
              <li>
                <strong>Burqas:</strong> Modest and stylish, crafted for comfort
                and elegance.
              </li>
              <li>
                <strong>Sarees:</strong> Traditional garments reimagined with
                modern designs and luxurious fabrics.
              </li>
            </ul>
          </div>

          {/* Kids' Clothing Section */}
          <div className="px-5 py-10 lg:px-20 lg:py-20 bg-gradient-to-b from-yellow-200 to-blue-200 text-center">
            <h2 className="text-2xl lg:text-4xl font-bold">
              Discover Kids' Clothing
            </h2>
            <p className="mt-4 text-sm lg:text-base leading-relaxed max-w-3xl mx-auto">
              Explore vibrant and fun kids' clothing, designed for comfort and
              style, perfect for all their adventures.
            </p>
            <ul className="mt-8 space-y-4 text-left max-w-3xl mx-auto">
              <li>
                <strong>T-Shirts:</strong> Bright and colorful designs for
                everyday wear.
              </li>
              <li>
                <strong>Pants:</strong> Comfortable and durable, perfect for
                active kids.
              </li>
              <li>
                <strong>Dresses:</strong> Adorable styles for special occasions.
              </li>
              <li>
                <strong>Jackets:</strong> Cozy and trendy for all seasons.
              </li>
              <li>
                <strong>Hoodies:</strong> Soft, warm, and perfect for playtime.
              </li>
            </ul>
          </div>

          <ProductSections />

          {/* Follow Us Section */}
          <div className="px-5 py-10 lg:px-20 lg:py-20 bg-gradient-to-b from-blue-200 to-indigo-100 text-center">
            <h2 className="text-2xl lg:text-4xl font-bold">
              Follow Us on Social Media
            </h2>
            <p className="mt-4 text-sm lg:text-base">
              Stay connected and follow our latest updates on social media!
            </p>
            <div className="flex justify-center gap-5 mt-10">
              {socialList.map((item, index) => {
                const Icon = item.logo;
                return (
                  <Link
                    key={index}
                    to={item.link}
                    className="transition-transform transform hover:scale-110"
                  >
                    <Icon className="w-10 h-10 bg-gray-600 p-2 text-white rounded-md" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Containar>
    </section>
  );
};

export default AboutInfo;
