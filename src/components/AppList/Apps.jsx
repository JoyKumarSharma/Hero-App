import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Card from '../Card/Card';

const Apps = () => {
    const allApps = useLoaderData();
    const [search, setSearch] = useState("");

    const filteredApps = allApps.filter(app => 
        app.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="py-10 px-4">
            <div className="flex flex-col items-center mb-10">
                <input 
                    type="text" 
                    placeholder="Search Apps..." 
                    className="input input-bordered w-full max-w-md rounded-full px-6"
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-[90%] mx-auto'>
                {
                    filteredApps.map(app => <Card key={app.id} app={app} />)
                }
            </div>
        </div>
    );
};

export default Apps;