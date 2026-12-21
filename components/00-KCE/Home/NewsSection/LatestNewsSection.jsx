'use client';

import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import Link from 'next/link';

import './LatestNews.css';


const NEWS_URL =
  'https://learn.kce.ac.in/category/news-event/';


/* ======================================================
   FEATURED NEWS HORIZONTAL SLIDER
====================================================== */

const FeaturedNewsSlider = ({ stories }) => {
  const sliderRef = useRef(null);

  const [activeIndex, setActiveIndex] =
    useState(0);


  /* ====================================================
     GET ALL CARDS
  ==================================================== */

  const getCards = () => {
    if (!sliderRef.current) {
      return [];
    }

    return Array.from(
      sliderRef.current.querySelectorAll(
        '.featured-slider-card'
      )
    );
  };


  /* ====================================================
     SCROLL TO SPECIFIC CARD
  ==================================================== */

  const scrollToCard = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;


    const cards = getCards();

    if (!cards.length) return;


    let nextIndex = index;


    /* Loop slider */
    if (nextIndex < 0) {
      nextIndex = cards.length - 1;
    }

    if (nextIndex >= cards.length) {
      nextIndex = 0;
    }


    const card = cards[nextIndex];


    const sliderRect =
      slider.getBoundingClientRect();

    const cardRect =
      card.getBoundingClientRect();


    const targetLeft =
      slider.scrollLeft +
      cardRect.left -
      sliderRect.left;


    slider.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });


    setActiveIndex(nextIndex);
  };


  /* ====================================================
     PREVIOUS
  ==================================================== */

  const handlePrevious = () => {
    scrollToCard(activeIndex - 1);
  };


  /* ====================================================
     NEXT
  ==================================================== */

  const handleNext = () => {
    scrollToCard(activeIndex + 1);
  };


  /* ====================================================
     UPDATE ACTIVE INDEX WHEN USER SWIPES
  ==================================================== */

  const handleSliderScroll = () => {
    const slider = sliderRef.current;

    if (!slider) return;


    const cards = getCards();

    if (!cards.length) return;


    const sliderRect =
      slider.getBoundingClientRect();


    let closestIndex = 0;

    let smallestDistance =
      Number.POSITIVE_INFINITY;


    cards.forEach((card, index) => {
      const cardRect =
        card.getBoundingClientRect();


      const distance = Math.abs(
        cardRect.left -
        sliderRect.left
      );


      if (
        distance <
        smallestDistance
      ) {
        smallestDistance =
          distance;

        closestIndex = index;
      }
    });


    setActiveIndex(
      closestIndex
    );
  };


  /* ====================================================
     RESET TO FIRST CARD WHEN DATA CHANGES
  ==================================================== */

  useEffect(() => {
    setActiveIndex(0);

    if (sliderRef.current) {
      sliderRef.current.scrollLeft = 0;
    }
  }, [stories]);


  return (
    <div className="featured-slider-area">

      {/* ================================================
          HEADER
      ================================================= */}

      <div className="featured-slider-header">

        <div className="featured-slider-heading-content">



        </div>


        {/* ================================================
            CONTROLS
        ================================================= */}

        <div className="featured-slider-controls">

          <div className="featured-slider-counter">

            <strong>
              {String(
                activeIndex + 1
              ).padStart(2, '0')}
            </strong>

            <span className="counter-divider">
              /
            </span>

            <span>
              {String(
                stories.length
              ).padStart(2, '0')}
            </span>

          </div>


          <button
            type="button"
            className="featured-slider-arrow"
            onClick={handlePrevious}
            aria-label="Previous news"
          >
            <i className="feather-arrow-left"></i>
          </button>


          <button
            type="button"
            className="featured-slider-arrow"
            onClick={handleNext}
            aria-label="Next news"
          >
            <i className="feather-arrow-right"></i>
          </button>

        </div>

      </div>


      {/* ================================================
          SLIDER
      ================================================= */}

      <div
        ref={sliderRef}
        className="featured-news-slider"
        onScroll={handleSliderScroll}
      >

        {stories.map(
          (story, index) => (

            <article
              key={`${story.title}-${index}`}
              className="featured-slider-card"
            >

              {/* IMAGE */}

              <div className="featured-slider-image">

                <img
                  src={story.image}
                  alt={story.title}
                  loading={
                    index < 2
                      ? 'eager'
                      : 'lazy'
                  }
                />


                <span className="featured-slider-number">

                  {String(
                    index + 1
                  ).padStart(2, '0')}

                </span>

              </div>


              {/* CONTENT */}

              <div className="featured-slider-content">

                {story.date && (

                  <div className="featured-slider-date">

                    <span className="featured-slider-date-icon">
                      <i className="feather-calendar"></i>
                    </span>

                    <span>
                      {story.date}
                    </span>

                  </div>

                )}


                <h3 className="featured-slider-card-title">
                  {story.title}
                </h3>


                {story.description && (

                  <p className="featured-slider-description">
                    {story.description}
                  </p>

                )}

              </div>

            </article>

          )
        )}

      </div>


      {/* ================================================
          PROGRESS
      ================================================= */}

      <div className="featured-slider-progress">

        <div className="featured-slider-progress-track">

          <span
            className="featured-slider-progress-value"
            style={{
              width: `${((activeIndex + 1) /
                stories.length) *
                100
                }%`,
            }}
          />

        </div>

      </div>


      {/* ================================================
          FOOTER
      ================================================= */}

      <div className="featured-news-footer">

        <Link
          href={NEWS_URL}
          className="kce-btn-primary rbt-btn hover-icon-reverse"
          target="_blank"
          rel="noopener noreferrer"
        >

          <span className="icon-reverse-wrapper">

            <span className="btn-text">
              View All News
            </span>

            <span className="btn-icon">
              <i className="feather-arrow-right"></i>
            </span>

            <span className="btn-icon">
              <i className="feather-arrow-right"></i>
            </span>

          </span>

        </Link>

      </div>

    </div>
  );
};



/* ======================================================
   RIGHT SIDE EVENTS LIST
====================================================== */

/* ======================================================
   RIGHT SIDE EVENTS LIST
====================================================== */

const NewsList = ({ events }) => {
  const shouldAnimate = events.length > 4;

  const EventItems = () => (
    <>
      {events.map((event, index) => (
        <div
          key={`${event.title}-${index}`}
          className="news-list-item"
        >
          <div className="news-list-date-box">
            <span className="month">
              {event.month}
            </span>

            <span className="day">
              {event.day}
            </span>
          </div>

          <div className="news-list-item-content">
            <a
              href={event.url || NEWS_URL}
              className="news-list-item-title"
              target="_blank"
              rel="noopener noreferrer"
            >
              {event.title}
            </a>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div className="news-list-sidebar">
      <div className="events-heading-area">

        <h3 className="events-title">
          Upcoming Events
        </h3>
      </div>

      <div
        className={`ticker-wrapper ${shouldAnimate ? "has-animation" : "no-animation"
          }`}
      >
        {shouldAnimate ? (
          <div className="ticker-track">
            {/* First complete set */}
            <div className="ticker-group">
              <EventItems />
            </div>

            {/* Exact duplicate for seamless loop */}
            <div
              className="ticker-group"
              aria-hidden="true"
            >
              <EventItems />
            </div>
          </div>
        ) : (
          <div className="ticker-static">
            <EventItems />
          </div>
        )}
      </div>

      <div className="sidebar-footer">
        <a
          href={NEWS_URL}
          className="kce-btn-primary rbt-btn hover-icon-reverse"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="icon-reverse-wrapper">
            <span className="btn-text">
              More News
            </span>

            <span className="btn-icon">
              <i className="feather-arrow-right"></i>
            </span>

            <span className="btn-icon">
              <i className="feather-arrow-right"></i>
            </span>
          </span>
        </a>
      </div>

      <div className="decor-dots"></div>
    </div>
  );
};



/* ======================================================
   MAIN COMPONENT
====================================================== */

export default function LatestNewsSection() {


  /* ====================================================
     ALL FEATURED NEWS
  ==================================================== */

  const featuredStories = [

    {
      month: 'DEC',
      day: '21',
      title:
        'Guest Lecture on Digital Twins: Creating Virtual Worlds of Real-Life Systems at KCE',
      url:
        'https://learn.kce.ac.in/digital-twins-guest-lecture-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/digitalwins-819x1024.webp', // Add featured image URL
    },
    {
      month: 'DEC',
      day: '21',
      title:
        'Workshop on Ethics in Research at Karpagam College of Engineering',
      url:
        'https://learn.kce.ac.in/ethics-in-research-workshop-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/ethics-819x1024.webp', // Add featured image URL
    },
    {
      month: 'DEC',
      day: '21',
      title:
        'Karpagam College of Engineering Announces MoU with EC-Council',
      url:
        'https://learn.kce.ac.in/kce-mou-with-ec-council/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/ec-council-827x1024.webp', // Add featured image URL
    },
    {
      month: 'DEC',
      day: '10',
      title:
        'TAKSHAK 26: National Level Management Fest at Karpagam College of Engineering',
      url:
        'https://learn.kce.ac.in/takshak-26-national-level-management-fest-at-karpagam-college-of-engineering/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/takshak-1024x724.jpg', // Add featured image URL
    },
    {
      month: 'DEC',
      day: '10',
      title:
        'Technical Seminar on Evolution of Technology and Modern Semiconductor Advancements',
      url:
        'https://learn.kce.ac.in/technical-seminar-on-evolution-of-technology-and-modern-semiconductor-advancements/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/evolution-819x1024.jpg',
    },
    {
      month: 'DEC',
      day: '03',
      title: 'Seminar on Beyond Coding: The Skills That Will Make You a Valuable Engineer in the AI Era at KCE',
      url: 'https://learn.kce.ac.in/seminar-on-beyond-coding-the-skills-that-will-make-you-a-valuable-engineer-in-the-ai-era-at-kce/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/cyber-819x1024.jpg',
    },
    {
      month: 'DEC',
      day: '05',
      title: 'One Day Partial Industry Delivery on Computer Networks at KCE',
      url: 'https://learn.kce.ac.in/one-day-partial-industry-delivery-on-computer-networks-at-kce/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/cse-network-819x1024.jpg',
    },
    {
      month: 'NOV',
      day: '13',
      title: 'KCE Honoured with the Awareness Advocate Award at IEEE Returning Mothers Conference 2026',
      url: 'https://learn.kce.ac.in/kce-honoured-with-the-awareness-advocate-award-at-ieee-returning-mothers-conference-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/12/awareness-819x1024.jpg',
    },
    {
      month: 'OCT',
      day: '10',
      title: 'SPOTKANIC ’26 – Alumni Meet for the Class of 2010 | School of Management Studies',
      url: 'https://learn.kce.ac.in/spotkanic-26-alumni-meet-2010-school-of-management/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-12-at-9.39.23-AM.jpeg',
    },
    {
      month: 'OCT',
      day: '09',
      title: 'IEEE Day Celebration 2026 – IEEE Connect: Igniting Connections, Shaping Tomorrow.',
      url: 'https://learn.kce.ac.in/ieee-day-celebration-connect-igniting-connections-shaping-tomorrow-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/10/ieee-day.jpeg',
    },
    {
      month: 'OCT',
      day: '07',
      title: 'AI-Enabled Virtual Labs: Transforming Experiential Learning for the Future',
      url: 'https://learn.kce.ac.in/ai-enabled-virtual-labs-transforming-experiential-learning-for-the-future/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-07-at-10.08.05-AM-819x1024.jpeg',
    },
    {
      month: 'OCT',
      day: '06',
      title: 'IEEE Day Celebration 2026 – From Campus to Global Community: The IEEE Journey',
      url: 'https://learn.kce.ac.in/ieee-day-celebration-2026-from-campus-to-global-community/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/10/ieee-day-celeb.jpg',
    },


    {
      month: 'OCT',
      day: '01',
      title: 'Seminar on Semiconductor Technology for 5G and 6G Communications',
      url: 'https://learn.kce.ac.in/seminar-on-semiconductor-technology-for-5g-and-6g-communications/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/10/semi-con-819x1024.jpeg', // Add featured image URL
    },

    {
      month: 'SEP',
      day: '26',
      title: 'Freshers’ Day 2026 – Live in Concert',
      url: 'https://learn.kce.ac.in/freshers-day-2026-live-in-concert/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-25-at-4.35.53-PM-819x1024.jpeg', // Add featured image URL
    },


    {
      month: 'SEP',
      day: '25',
      title: 'PG Induction Programme – MBA 2026',
      url: 'https://learn.kce.ac.in/pg-induction-programme-mba-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-25-at-4.29.51-PM-819x1024.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '25',
      title: 'NOVAH 2026 | PG Induction Programme for MCA 2026–2028',
      url: 'https://learn.kce.ac.in/novah-2026-pg-induction-programme-for-mca-2026-2028/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/novah25-819x1024.jpeg', // Add featured image URL
    },

    {
      month: 'SEP',
      day: '24',
      title: 'PG Induction Programme 2026 | ALOHA x NOVAH | KCE',
      url: 'https://learn.kce.ac.in/pg-induction-programme-2026-aloha-x-novah-kce/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/pg-pr-1-819x1024.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '25',
      title:
        'The Big Bang Theory | 5th Installation Ceremony of Rotaract Club of KCE',
      url:
        'https://learn.kce.ac.in/the-big-bang-theory-5th-installation-ceremony-of-rotaract-club-of-kce/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/rotract-721x1024.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '25',
      title: 'Hackverse 2.0 | External Hackathon by Department of CSE, KCE',
      url:
        'https://learn.kce.ac.in/hackverse-2-0-external-hackathon-by-department-of-cse-kce/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/hackverse-2-1024x682.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '23',
      title: 'ALOHA 2026 & NOVAH 2026 – Inauguration of PG Programme 2026',
      url:
        'https://learn.kce.ac.in/aloha-2026-novah-2026-inauguration-of-pg-programme-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/novah-819x1024.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '23',
      title: 'ALOHA & NOVAH 2026',
      url: 'https://learn.kce.ac.in/aloha-novah-2026/',
      image: 'https://learn.kce.ac.in/wp-content/uploads/2026/09/novah1-1024x768.jpeg', // Add featured image URL
    },


    {
      month: 'SEP',
      day: '21',
      title:
        'One-Week ATAL Offline FDP on AI-Driven Quantum Computing: Foundations and Real-World Applications',
      url:
        'https://learn.kce.ac.in/one-week-atal-offline-fdp-on-ai-driven-quantum-computing/',
      image:
        'https://learn.kce.ac.in/wp-content/uploads/2026/09/One-Week-ATAL-1024x768.jpeg', // Add featured image URL
    },
    {
      month: 'SEP',
      day: '16',
      title:
        'Inaugural of Cyber Security Clubs & Awareness Programme on Women Cyber Safety',
      url:
        'https://learn.kce.ac.in/inaugural-of-cyber-security-clubs-awareness-programme-on-women-cyber-safety/',
      image:
        'https://learn.kce.ac.in/wp-content/uploads/2026/09/women-819x1024.jpeg', // Add featured image URL
    },
    // SEP 11
    {
      month: 'SEP',
      day: '11',
      title:
        'Hackverse 2.0 – External Hackathon',
      url:
        'https://learn.kce.ac.in/hackverse-2-0-external-hackathon/',
      image:
        'https://learn.kce.ac.in/wp-content/uploads/2026/08/WhatsApp-Image-2026-08-20-at-11.45.42-AM-1.jpeg', // Add featured image URL
    },




  ];

  /* ====================================================
     UPCOMING EVENTS
  ==================================================== */

  const eventsData = [
    {
      month: 'FEB',
      day: '19',
      title: 'Mexhibit 2027 (15th Edition): National Level Project Model Display Contest',
      url: 'https://learn.kce.ac.in/mexhibit-2027-national-level-project-contest/',
    },
    {
      month: 'DEC',
      day: '23',
      title: 'ROBODRONES 2026: Robotics and Drone Technology Hackathon',
      url: 'https://learn.kce.ac.in/robodrones-hackathon-2026/',
    },
    {
      month: 'DEC',
      day: '22',
      title: 'PromptCraft 2026: Think, Prompt, Innovate and Build at KCE',
      url: 'https://learn.kce.ac.in/promptcraft-2026/',
    },
    {
      month: 'DEC',
      day: '19',
      title: 'Sangamam 2026 - Grand Alumni Meet at Karpagam College of Engineering ',
      url: 'https://learn.kce.ac.in/sangamam-2026-grand-alumni-meet-at-karpagam-college-of-engineering/',
    },
    {
      month: 'DEC',
      day: '14',
      title: 'Workshop on Thermal Science Principles in Renewable Energy Systems and Sustainable Energy Technologies',
      url: 'https://learn.kce.ac.in/thermal-science-renewable-energy-workshop/',
    },
    {
      month: 'DEC',
      day: '12',
      title: 'One Day Faculty Development Programme on AI Tools for Academics and Research',
      url: 'https://learn.kce.ac.in/ai-tools-for-academics-and-research/',
    },
    {
      month: 'DEC',
      day: '11',
      title: 'Workshop on Demystifying the Java Collections',
      url: 'https://learn.kce.ac.in/workshop-on-demystifying-the-java-collections/',
    },
    {
      month: 'DEC',
      day: '11',
      title: 'MoU Signing with MECHPRO Technologies',
      url: 'https://learn.kce.ac.in/kce-mou-signing-mechpro-technologies/',
    },
    {
      month: 'DEC',
      day: '11',
      title: 'Webinar on Enabling RAG-Powered Chatbots Using Intel AI Tools',
      url: 'https://learn.kce.ac.in/webinar-on-enabling-rag-powered-chatbots-using-intel-ai-tools/',
    },

  ];


  /* ====================================================
     OUTPUT
  ==================================================== */

  return (

    <section className="latest-news-wrapper">


      <div className="latest-news-section-header">

        <span className="latest-news-small-title">
          Discover KCE
        </span>


        <h2 className="latest-news-heading">
          Latest News
        </h2>

      </div>


      <div className="latest-news-grid">


        {/* LEFT SIDE */}

        <div className="featured-news-column">

          <FeaturedNewsSlider
            stories={featuredStories}
          />

        </div>


        {/* RIGHT SIDE */}

        <NewsList
          events={eventsData}
        />


      </div>

    </section>

  );
}