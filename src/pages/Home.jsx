import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import "./Home.css";
import logo1 from "../assets/igugruh.jpg";
import logo2 from "../assets/4796_01.jpg";
import Cardlist from "./cardlist";
import Navbar from "./navbar";

function Home() {
  return (
    <>
      <Navbar />
      <div className="hamma-maxsulot">
      <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
        <SwiperSlide className="logo1">
          <img src={logo1} alt="Slide 1" />
        </SwiperSlide>
        <SwiperSlide className="logo1">
          <img src={logo1} alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide className="logo1">
          <img src={logo1} alt="Slide 3" />
        </SwiperSlide>
        <SwiperSlide className="logo1">
          <img src={logo1} alt="Slide 4" />
        </SwiperSlide>
        <SwiperSlide className="logo1">
          <img src={logo1} alt="Slide 5" />
        </SwiperSlide>
      </Swiper>
      <div className="logo2">
        <h1>kun maxsulotlari</h1>
        <img src={logo2} alt="Benzinli skuter BONVI 4796" />
        <p>Benzinli skuter BONVI 4796</p>
        <h2>19 450 300 so'm</h2>
        <h3>2 278 000 so'm ⨱ 12 oy</h3>
      </div>
      </div>

      <Cardlist />
    </>
  );
}

export default Home;
