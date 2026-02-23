import Image from "next/image";
import React from "react";

type Props = {
  icon: string;
  name: string;
  description: string;
};
const ServicesCards = ({ icon, name, description }: Props) => {
  return (
    <div>
      <Image src={icon} alt="name" width={60} height={60} />
      <h1 className="mt-6 text-xl md:text-2xl font-bold text-gray-200">
        {name}
      </h1>
      <p className="mt-6 text-gray-300">{description}</p>
    </div>
  );
};

export default ServicesCards;
