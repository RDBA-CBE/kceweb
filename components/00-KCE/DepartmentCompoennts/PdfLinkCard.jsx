"use client";
import React from "react";
import { ExternalLink } from "lucide-react";
import RichText from "./RichText";
import styles from "./PdfLinkCard.module.css";

const PdfIcon = () => (
  <svg
    className={styles.pdfIcon}
    viewBox="0 0 88 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M16 4h42l22 22v68a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6Z"
      fill="#ffffff"
      stroke="#e2e8f0"
      strokeWidth="2.5"
    />
    <path d="M58 4v18a4 4 0 0 0 4 4h18L58 4Z" fill="#d1d5db" />
    <rect x="2" y="18" width="46" height="22" rx="4" fill="#b91c1c" />
    <text
      x="25"
      y="34"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="14"
      fontWeight="700"
      fontFamily="Arial, sans-serif"
      letterSpacing="0.8"
    >
      PDF
    </text>
    <path
      d="M44.5 50c-1.5 0-2.6 1.6-2.4 4.2.2 3.1 1.6 7.5 3.8 11.7-2.2 5.4-5.2 11.1-7.8 14.9-5.5 2-11.2 5.1-12.1 8.1-.5 1.8.8 3.1 2.4 3.1 3.2 0 7.7-4.8 11.7-11.2 4.6-1.5 10.1-2.8 15-3.2 3.6 3.5 7.4 5.7 10.2 5.7 2.4 0 3.7-1.4 3.7-3 0-2.6-3.7-4.3-10.3-4.3-1.4 0-2.9.1-4.5.3-3.1-3.1-5.9-7.1-7.7-11.2 1.2-4.2 1.9-8 1.5-10.7-.3-2.9-1.7-4.4-3.5-4.4Z"
      stroke="#b91c1c"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PdfLinkCard = ({ data }) => {
  if (!data?.content?.length) return null;

  return (
    <section className={styles.section}>
      <div className="section-wid">
        {data?.title && (
          <h2 className={`${styles.heading} text-center section-ti`}>
            {data.title}
          </h2>
        )}

        <div className="row g-4 justify-content-center">
          {data.content.map((item, i) => (
            <div className="col-12 col-sm-6 col-lg-4" key={item.id ?? i}>
              <a
                href={item.url}
                target={item?.target || "_blank"}
                rel="noopener noreferrer"
                className={styles.card}
              >
                <div className={styles.iconWrap}>
                  {item.src ? (
                    <img
                      src={item.src}
                      alt="PDF icon"
                      className={styles.pdfIcon}
                    />
                  ) : (
                    <PdfIcon />
                  )}
                </div>

                <RichText
                  as="h3"
                  className={`${styles.title} sub-ti`}
                  content={item.title}
                />

                <span className={styles.cta}>
                  <span>{item?.urlText || "View Document"}</span>
                  <ExternalLink size={16} className={styles.ctaIcon} />
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PdfLinkCard;
