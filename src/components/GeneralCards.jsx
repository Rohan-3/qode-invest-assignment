import React from 'react';

const GeneralCards = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">
      {data.map((card, index) => (
        <div 
          key={index} 
          className="p-6 flex flex-col justify-between bg-white  rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[16px] font-semibold">{card.title}</h2>
            <a href="#" className="text-blue-600 hover:text-blue-800">
              <img src={card.image} alt={card.title} className="h-6 w-6" />
            </a>
          </div>
          <p className="text-gray-700 text-[14px]">{card.text}</p>
        </div>
      ))}
    </div>
  );
}

export default GeneralCards;
