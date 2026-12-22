"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

import styles from "./AlumniSlider.module.css";

const alumniData = [
  { name: "Mahendran Kamatchi", role: "Cellular Firmware Engineer", company: "Apple", img: "/images/kce/home/alumini/3.png" },
  { name: "Mohammed Javid", role: "Software Engineer", company: "Apple", img: "/images/kce/home/alumini/1.png" },
  { name: "Vignesh Sukumar", role: "Senior Software Engineer", company: "Microsoft", img: "/images/kce/home/alumini/2.png" },
  { name: "Kaarthic Manickam", role: "Engineering Manager", company: "Meta", img: "/images/kce/home/alumini/11.png" },
  { name: "Jawahar Ganeshs", role: "Technical Advisor", company: "Microsoft", img: "/images/kce/home/alumini/10.png" },
  { name: "H Mohamed Sunfeer", role: "Senior Security Software Engineer", company: "Nvidia", img: "/images/kce/home/alumini/9.png" },
  { name: "R Suganthraj", role: "Software Development Engineer", company: "Amazon", img: "/images/kce/home/alumini/8.png" },
  { name: "Sarumathi S", role: "Software Development Engineer", company: "Amazon", img: "/images/kce/home/alumini/7.png" },
  { name: "Sivakumar A", role: "Principal Member", company: "Oracle", img: "/images/kce/home/alumini/6.png" },
  { name: "J Vijay Shankar", role: "Software Development Engineer", company: "Amazon", img: "/images/kce/home/alumini/5.png" },
  { name: "Vamsikrishnan M", role: "Software Development Engineer", company: "Amazon", img: "/images/kce/home/alumini/4.png" },

  // Asia Pacific Chapter
  { name: "Shanthini Rajesh", role: "Operations Manager", company: "Bi3 Technologies, Australia", img: "/images/kce/home/alumini/asia/Shanthini-Rajesh.png" },
  { name: "Sureshkumar Unnikrishnan", role: "Application Engineer", company: "Siemens-PLM, Tokyo", img: "/images/kce/home/alumini/asia/Sureshkumar-Unnikrishnan.png" },
  { name: "Ajoy Joysingh Thanikal", role: "Technical Sales Support / Application Engineer", company: "KSB Taiwan, Taiwan", img: "/images/kce/home/alumini/asia/Ajoy-Joysingh-Thanikal.png" },

  // Global Alumni Connect
  { name: "Lakshmanan T", role: "Senior Cost Engineer", company: "Harley-Davidson Motor Company, USA", img: "/images/kce/home/alumini/global/Lakshmanan-T.png" },
  { name: "Dr. Vijaisri Nagarajan", role: "Industry Process Expert Specialist", company: "Dassault Systemes, USA", img: "/images/kce/home/alumini/global/Dr-Vijaisri-Nagarajan.png" },
  { name: "Selva Kumar Raju", role: "Operational Excellence Leader", company: "Sanofi, USA", img: "/images/kce/home/alumini/global/Selva-Kumar-Raju.png" },
  { name: "Vigneesh Baskaran", role: "Process Engineer", company: "Ply Gem, Canada", img: "/images/kce/home/alumini/global/Vigneesh-Baskaran.png" },
  { name: "Naresh Kuppuswamy", role: "Strategic Growth Advisor", company: "NextWealth, USA", img: "/images/kce/home/alumini/global/Naresh-Kuppuswamy.png" },
  { name: "Prem Siddharth", role: "Manager", company: "Deloitte, USA", img: "/images/kce/home/alumini/global/Prem-Siddharth.png" },
  { name: "Venugopal Kalyanasundaram", role: "Senior Backend Developer", company: "Deriv, UAE", img: "/images/kce/home/alumini/global/Venugopal-Kalyanasundaram.png" },
  { name: "Deepak Rajan Kannapan", role: "SOC Analyst", company: "MBC Technology, USA", img: "/images/kce/home/alumini/global/Deepak-Rajan-Kannapan.png" },

  // North America Chapter
  { name: "Dhyaneswaran Sethumathavan", role: "Senior Application Engineering Technical Lead", company: "Vanguard, USA", img: "/images/kce/home/alumini/north-america/Dhyaneswaran-Sethumathavan.png" },
  { name: "SriKarthick Vijayakumar", role: "Senior Executive Director", company: "J. P. Morgan Chase, USA", img: "/images/kce/home/alumini/north-america/SriKarthick-Vijayakumar.png" },
  { name: "Sivakumar Aruchamy", role: "Principal Platform Software Engineer", company: "Oracle, Seattle, USA", img: "/images/kce/home/alumini/north-america/Sivakumar-Aruchamy.png" },
  { name: "Koneshwaran Kanagaraj", role: "Application Development Specialist", company: "Accenture, Canada", img: "/images/kce/home/alumini/north-america/Koneshwaran-Kanagaraj.png" },

  // Bangalore Chapter
  { name: "Vetriselvan Jayachandiran", role: "Sr. Staff Engineer", company: "Qualcomm", img: "/images/kce/home/alumini/bangalore/Vetriselvan.png" },
  { name: "Arunkumar S", role: "Senior SCM Consultant", company: "Oracle", img: "/images/kce/home/alumini/bangalore/Arunkumar.png" },
  { name: "Gopi R", role: "Senior Customer Operations Engineer", company: "Cloudera, Inc", img: "/images/kce/home/alumini/bangalore/Gopi.png" }
];

const AlumniSlider = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>ALUMNI SUCCESS STORIES</h2>

      <Swiper
        modules={[EffectCoverflow, Autoplay]}
        effect="coverflow"
        centeredSlides
        loop
        loopAdditionalSlides={2}
        watchSlidesProgress
        speed={600}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        slidesPerView={5}
        breakpoints={{
          0: { slidesPerView: 1.2, spaceBetween: 16 },
          768: { slidesPerView: 2, spaceBetween: 24 },
          850: { slidesPerView: 3, spaceBetween: 24 },
          1300: { slidesPerView: 4, spaceBetween: 30 },
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 60,
          depth: 220,
          modifier: 1.2,
          slideShadows: false,
        }}
        className={styles.swiper}
      >
        {alumniData.map((item, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <div className={styles.card}>
              <img src={item.img} alt={item.name} />
              <h5>{item.name}</h5>
              <p className={styles.role}>{item.role}</p>
              <p className={styles.company}>{item.company}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AlumniSlider;
