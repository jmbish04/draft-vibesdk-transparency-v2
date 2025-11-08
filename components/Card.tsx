
import React, { ReactNode } from 'react';

interface CardProps {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, description, children, className = '' }) => {
  return (
    <div className={`bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{description}</p>
      <div className="bg-gray-50/70 p-4 rounded-xl border border-gray-200">
        {children}
      </div>
    </div>
  );
};

export default Card;
