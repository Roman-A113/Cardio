import React from "react";
import {Swiper, SwiperSlide} from "swiper/react";
import {Autoplay, Navigation, Pagination} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./HeroSlider.css";

const slides = [
    "/images/slide1.png",
    "/images/slide2.png",
    "/images/slide3.png",
];


const HeroSlider: React.FC = () => {
    return (
        <section className="hero-slider">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{clickable: true}}
                autoplay={{delay: 5000, disableOnInteraction: false}}
                loop={true}
                speed={800}
                className="my-swiper"
            >
                {slides.map((src, index) => (
                    <SwiperSlide key={index}>
                        <img src={src} alt={`Слайд ${index + 1}`} className="slide-image"/>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default HeroSlider;
