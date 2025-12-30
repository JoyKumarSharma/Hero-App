import React from 'react';
import downloadIcon from "../../assets/icon-downloads.png";
import ratingIcon from "../../assets/icon-ratings.png";
import { useNavigate } from 'react-router';

const Card = ({ app }) => {
    const navigate = useNavigate();
    const { title, image, downloads, ratingAvg, id } = app;

    return (
        <div 
            onClick={() => navigate(`/apps/${id}`)}
            className="group cursor-pointer"
        >
            <div className="card bg-white border border-gray-300 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden">
                <figure className="bg-gray-100 p-6">
                    <img
                        src={image}
                        alt={title}
                        className='w-full h-40 object-contain group-hover:scale-105 transition-transform duration-300'
                    />
                </figure>
                <div className="card-body p-5 bg-white">
                    {/* এখানে কালার পরিবর্তন করা হয়েছে */}
                    <h2 className="text-2xl font-black text-gray-900 mb-3 line-clamp-1">
                        {title}
                    </h2>
                    
                    <div className='flex items-center justify-between mt-2'>
                        <div className='flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-sm'>
                            <img src={downloadIcon} className='h-4 w-4' alt="downloads" />
                            {downloads}
                        </div>
                        <div className='flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-bold text-sm'>
                            <img src={ratingIcon} className='h-4 w-4' alt="ratings" />
                            {ratingAvg}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;