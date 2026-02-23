import React from "react";
import ServicesCards from "./ServicesCards";
import { servicesData } from "@/constant/constant";

const Services = () => {
  return (
    <section className="pt-16 pb-20">
      <div className="text-center">
        <h1 className="text-2xl md:text-4xl xl:text-5xl font-bold text-white leading-tight">
          Collaborate with brands <br />
          and agencies to create <br />
          impactful results
        </h1>
      </div>

      <div className="w-[90%] sm:w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-20">
        {servicesData.map((service, index) => (
          <ServicesCards key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

export default Services;
