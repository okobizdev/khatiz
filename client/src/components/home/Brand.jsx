import React, { useState, useEffect, useContext, useRef } from "react";
import axios from "axios";
import Containar from "../../layouts/Containar";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { useInView, motion, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";
import ApiContext from "../baseapi/BaseApi";
import { PiShootingStarFill } from "react-icons/pi";

const Brand = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const animation = useAnimation();
  const [data, setData] = useState([]); // Initialize as empty array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const baseApi = useContext(ApiContext);

  useEffect(() => {
    getCZone();
  }, []);

  // useEffect(() => {
  //   getCArea(ZoneKey);
  // }, [ZoneKey]);

  const getCZone = async () => {
    try {
      const response = await axios.get(
        // `https://courier-api-sandbox.pathao.com/aladdin/api/v1/issue-token`,
        `https://api-hermes.pathao.com/aladdin/api/v1/issue-token`,
        {
          client_id: "3YaOMDLdxq",
          client_secret: "TVN4Zb6udtnijTqbjFNw8LHRJyWsPnYvA0gt5q6I",
          username: "tech10mirpur@gmail.com",
          password: "@Tech10@",
          grant_type: "password",
        },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      // console.log("Token received:", response.data);
    } catch (error) {
      console.error("Error fetching token:", error);
    }
  };

  useEffect(() => {
    if (inView) {
      animation.start({
        opacity: 1,
        y: 0,
        transition: {
          duration: 1,
          delay: 0.3,
          ease: "easeIn",
        },
      });
    }
  }, [inView, animation]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${baseApi}/brand`);
        setData(response.data?.data.doc || []); // Fallback to empty array
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [baseApi]);

  return (
    <>
      {data.length > 0 && ( // Check if data exists
        <section
          ref={ref}
          className="py-14 lg:py-28 overflow-hidden bg-[#F6F7FB]"
        >
          <Containar>
            <div className="border p-5">
              <p className=" text-primary text-sm flex items-center gap-2">
                <PiShootingStarFill className="bg-primary font-bold text-2xl p-1 rounded-full text-white" />
                This Month
              </p>
              <h3 className="text-[16px] mr-3 lg:text-[18px] text-gray-800 font-medium mt-1 uppercase">
                Search by Brand
              </h3>
            </div>

            <motion.div className="mt-10 relative">
              <Swiper
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                loop={true}
                speed={1000}
                autoplay={{ delay: 1000, pauseOnMouseEnter: true }}
                pagination={{ clickable: true }}
                navigation={{
                  nextEl: ".swiper-button-next7",
                  prevEl: ".swiper-button-prev7",
                }}
                breakpoints={{
                  370: {
                    slidesPerView: 2,
                  },
                  640: {
                    slidesPerView: 3,
                  },
                  768: {
                    slidesPerView: 4,
                  },
                  1024: {
                    slidesPerView: 6,
                  },
                  1280: {
                    slidesPerView: 6,
                  },
                }}
                className="mySwiper mx-4"
              >
                {data.map((item, index) => (
                  <SwiperSlide key={index} className="mx-2">
                    <div className="w-32 h-32 border-border border">
                      <Link
                        className="w-full h-full"
                        to={`/shop/brand/${item?._id}/${item?.title}`}
                      >
                        <img
                          className="object-cover w-full h-full"
                          alt="brand"
                          src={item?.photo}
                        />
                      </Link>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div
                className={`swiper-button-next7 absolute right-1 z-20 -top-[85px] -translate-y-1/2 w-8 h-8 border bg-white hover:bg-primary transition-all 
              ease-linear hover:text-white cursor-pointer hover:border-primary border-[#b6b5b2] flex justify-center items-center text-[#858380]`}
              >
                <FaChevronRight className="text-xs" />
              </div>
              <div
                className={`swiper-button-prev7 absolute right-14 z-20 -top-[85px] -translate-y-1/2 w-8 h-8 border bg-white hover:bg-primary transition-all 
              ease-linear hover:text-white cursor-pointer hover:border-primary border-[#b6b5b2] flex justify-center items-center text-[#858380]`}
              >
                <FaChevronLeft className="text-xs" />
              </div>
            </motion.div>
          </Containar>
        </section>
      )}
    </>
  );
};

export default Brand;
