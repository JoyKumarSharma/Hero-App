import React, { Suspense } from 'react';
import Banner from '../Banner/Banner';
import Cards from '../Card/Cards';

const trendAppsPromise = fetch("/trendApps.json").then(res => res.json());

const Home = () => {
    return (
        <div>
            <Banner />
            <div className='w-[80%] mx-auto text-black flex flex-col items-center my-10 gap-1'>
                <h1 className='text-4xl font-extrabold'>Trending Apps</h1>
                <p className='text-lg text-black-500'>Explore the most popular applications developed by our team.</p>
            </div>
            
            <Suspense fallback={<div className="text-center py-10 text-xl font-semibold">Loading Amazing Apps...</div>}>
                <Cards trendApps={trendAppsPromise} />
            </Suspense>
        </div>
    );
};

export default Home;