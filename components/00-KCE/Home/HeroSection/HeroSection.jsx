"use client";

import BackgroundSlider from "./BackgroundSlider";
import StatCard from "./StatCard";
import ActionCard from "./ActionCard";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <a
        href="https://forms.gle/ZT2Q6BSUt6dTn6LK9"
        target="_blank"
        rel="noopener noreferrer"
        className="alumni-strip"
      >
        <span className="alumni-strip-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M12 3 1 8l11 5 9-4.09V14h2V8L12 3zm0 7.18L5.82 8 12 5.18 18.18 8 12 10.18zM5 11.2v3.3c0 .4.2.77.54.98C7.21 16.52 9.57 17.2 12 17.2s4.79-.68 6.46-1.72c.34-.21.54-.58.54-.98v-3.3l-7 3.18-7-3.18z" />
          </svg>
        </span>
        <span className="alumni-strip-text">ALUMNI REGISTRATION</span>
        <span className="alumni-strip-arrow" aria-hidden="true">&rarr;</span>
      </a>
      {/* Background image slider */}
      <BackgroundSlider
        images={[


          "/images/kce/home/banner/home-bs-1.webp",
          "/images/kce/home/banner/home-bs-2.webp",
          "/images/kce/home/banner/home-bs-3.webp",
          "/images/kce/home/banner/home-bs-4.webp",
          "/images/kce/home/banner/home-bs-5.webp",
          // "/images/kce/home/banner/b1.jpg",
          // "/images/kce/home/banner/banner-img2.webp",
          // "/images/kce/home/banner/banner-img3.webp",
          // "/images/kce/home/banner/banner-img5.webp",
          // "/images/kce/home/banner/banner.png",
          // "/images/kce/home/banner/banner-1.png",

        ]}
      />

      {/* Bottom overlay */}
      <div className="hero-bottom">
        {/* LEFT – Stats */}
        <div className="stats-box">
          <StatCard value="1544+" label="Placements" />
          <StatCard value="232+" label="Companies" />
          <StatCard value="43" label="LPA - Max Salary" />
          {/* <StatCard value={(
      <div style={{ display: "flex", gap: "4px" }}>
        <img src="/images/kce/home/avatar.png" alt="" style={{ width: "42px", borderRadius: "50%" }} />
        <img src="/images/kce/home/avatar.png" alt="" style={{ width: "42px", borderRadius: "50%" }} />
        <img src="/images/kce/home/avatar.png" alt="" style={{ width: "42px", borderRadius: "50%" }} />
        <img src="/images/kce/home/avatar.png" alt="" style={{ width: "42px", borderRadius: "50%" }} />
      </div>
    )} 
    label="Lorem ipsum" 
    isLast 
  /> */}
        </div>

        {/* RIGHT – CTA */}

        <div className="cta-box">
          <div className="alumni-blink">
            <ActionCard
              title="ALUMNI REGISTRATION"
              url="https://forms.gle/ZT2Q6BSUt6dTn6LK9"
              external
            />
          </div>

          <div className="alumni-blink">
            <ActionCard
              title="ALUMNI AWARDS"
              url="https://forms.gle/XkarubU2btPbvumHA"
              external
            />
          </div>

          {/* <ActionCard
    title="CAMPUS TOUR"
    url="https://www.youtube.com/watch?v=uTIQvS38B4g&t=3s"
    external
  /> */}
          <ActionCard
            title="PLACEMENT"
            url="/placement"
          />
          <ActionCard
            title="CENTER OF EXCELLENCE"
            url="/center-of-excellence"
          />
        </div>

      </div>
    </section>
  );
}
