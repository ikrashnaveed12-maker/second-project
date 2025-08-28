import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { motion } from 'framer-motion';
import img1 from '../../public/img1.jpg'
import img2 from '../../public/img2.jpg'
import img3 from '../../public/img3.jpg'
import img4 from '../../public/img4.jpg'

 
const Sli_der = () => {
  return (
    <div className="relative w-full h-screen">
      <Swiper
        modules={[Pagination, Autoplay, Navigation]}
        pagination={{ clickable: true }}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        className="h-full"
      >
        <SwiperSlide>
          <img src={img1} className="w-full h-screen object-cover" alt="Slide 1" />

        </SwiperSlide>
        <SwiperSlide>
          <img src={img2} className="w-full h-screen object-cover" alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img3} className="w-full h-screen object-cover" alt="Slide 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img4} className="w-full h-screen object-cover" alt="Slide 3" />
        </SwiperSlide>
      </Swiper>

      <motion.div className="absolute bottom-20 w-full text-center text-yellow-500 z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-2xl sm:text-4xl font-bold">Ikrash Technical</h1>
        <p className="text-xs sm:text-sm mt-2">Please Like, Share & Subscribe</p>
      </motion.div>
    </div>
  );
};

export default Sli_der;