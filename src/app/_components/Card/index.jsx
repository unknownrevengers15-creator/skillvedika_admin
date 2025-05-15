'use client';

import React from "react";
import Link from "next/link"; // Import Link for Next.js routing

const Card = ({ title, value, icon: Icon, bgColor = "bg-blue-800", isClickable = false, link = "#" }) => {
  // Common card styles
  const cardClasses = `${bgColor} p-6 rounded-lg shadow-lg flex items-center space-x-4 cursor-${isClickable ? 'pointer' : 'default'}`;

  // If the card is clickable, wrap it in a Link
  const CardContent = (
    <div className={cardClasses}>
      <div className="text-white flex-grow">
        <h3 className="text-white text-xl font-medium">{title}</h3>
        <p className="text-white text-3xl font-semibold mt-2">{value}</p>
      </div>
      {Icon && (
        <div className="flex items-center justify-center">
          <Icon className="text-4xl text-white" />
        </div>
      )}
    </div>
  );

  // If the card is clickable, return it wrapped in a Link
  return isClickable ? (
    <Link href={link}>
      {CardContent}
    </Link>
  ) : (
    CardContent
  );
};

export default Card;
