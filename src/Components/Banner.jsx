import React from "react";
import bannerImg from "../assets/banner-img-1.png";

const Banner = () => {
  return (
    <div className="text-center py-10">
      <div>
        <h1>Dependable Care, Backed by Trusted Professionals.</h1>
        <p>
          Our platform connects you with verified, experienced doctors across various specialties — all at your
          convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive
          quality care you can trust.
        </p>
      </div>
      <div className="flex gap-10">
        <img src={bannerImg} />
        <img src={bannerImg} />
      </div>
    </div>
  );
};

export default Banner;
