import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import image1 from "../assets/telu and governor.jpeg";
import image2 from "../assets/images (4).jpg";
import image4 from "../assets/687cb3f3621b80.57544337Processed.jpg";
import palaceImage from "../assets/aafin-olodumare-palace.jpg";
import iwoDayImage from "../assets/iwo-day-celebration.jpg";
import oluwoPortrait from "../assets/oluwo-royal-portrait.jpg";

const ImageCarousel = () => {
  return (
    <Swiper
      spaceBetween={0}
      centeredSlides={true}
      autoplay={{
        delay: 4500,
        disableOnInteraction: false,
      }}
      loop={true}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]}
      className="image-carousel"
    >
      {[image1, oluwoPortrait, palaceImage, iwoDayImage, image2, image4].map((img, index) => (
        <SwiperSlide key={index}>
          <img
            loading="lazy"
            src={img}
            alt={`Iwo Land Heritage ${index + 1}`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ImageCarousel;
