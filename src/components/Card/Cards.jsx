import React, { use } from 'react';
import Card from './Card';
import { useNavigate } from 'react-router';

const Cards = ({ trendApps }) => {
    const navigate = useNavigate();
    const appsData = use(trendApps);

    if (!appsData) return null;

    return (
        <div className="flex flex-col justify-center items-center gap-6 mb-20">
            <div className='grid w-[90%] gap-6 gap-y-10 mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
                {
                    appsData.slice(0, 8).map(app => (
                        <Card key={app.id} app={app} />
                    ))
                }
            </div>
            <button 
                onClick={() => navigate("/apps")} 
                className="btn btn-primary btn-lg px-12 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
                View All Apps
            </button>
        </div>
    );
};

export default Cards;