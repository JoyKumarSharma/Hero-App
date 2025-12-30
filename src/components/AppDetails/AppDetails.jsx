import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addItem } from '../../utilities/localStorage';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const AppDetails = () => {
    const { appsId } = useParams();
    const data = useLoaderData();
    const [app, setApp] = useState(null);

    useEffect(() => {
        const singleApp = data.find(item => item.id === parseInt(appsId));
        setApp(singleApp);
    }, [data, appsId]);

    if (!app) return <div>Loading...</div>;

    const colors = ['#f97316', '#fb923c', '#fdba74', '#fed7aa', '#ffedd5'];

    return (
        <div className="p-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row gap-10 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <img src={app.image} className="w-64 h-64 object-contain bg-gray-50 p-5 rounded-3xl" alt={app.title} />
                <div className="flex-1 space-y-4">
                    <h1 className="text-4xl font-bold">{app.title}</h1>
                    <p className="text-purple-600 text-xl font-medium">Developed by: {app.companyName}</p>
                    <div className="flex gap-10 py-5 border-y border-gray-100">
                        <div><p className="text-gray-400">Downloads</p><p className="text-2xl font-bold">{app.downloads}</p></div>
                        <div><p className="text-gray-400">Rating</p><p className="text-2xl font-bold">{app.ratingAvg}</p></div>
                        <div><p className="text-gray-400">Reviews</p><p className="text-2xl font-bold">54K</p></div>
                    </div>
                    <button onClick={() => addItem(app.id)} className="btn bg-[#00D991] hover:bg-[#00BD7E] text-white border-none px-10 rounded-lg font-bold text-lg">
                        Install Now ({app.size} MB)
                    </button>
                </div>
            </div>

            <div className="mt-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold mb-8">Ratings</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={app.ratings}>
                            <XAxis type="number" hide />
                            <YAxis dataKey="name" type="category" width={60} />
                            <Tooltip cursor={{fill: 'transparent'}} />
                            <Bar dataKey="count" radius={[0, 10, 10, 0]}>
                                {app.ratings.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="mt-12">
                <h3 className="text-2xl font-bold mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{app.description}</p>
            </div>
        </div>
    );
};

export default AppDetails;