import InnerBanner from "@/components/00-KCE/common/InnerBanner";
import PdfLinkCard from "@/components/00-KCE/DepartmentCompoennts/PdfLinkCard";
import data from "@/JSON/nba_dcs.json";
import React from "react";

export const metadata = {
  title: "NBA DCS | Karpagam College of Engineering",
  description:
    "View NBA DCS documents for the Department of Artificial Intelligence and Data Science and the Department of Computer Science and Engineering (Cyber Security) at KCE.",
};

const page = () => {
  return (
    <>
      <InnerBanner data={data?.banner} />
      {data?.sections?.map((section, index) => (
        <PdfLinkCard key={index} data={section.data} />
      ))}
    </>
  );
};

export default page;
