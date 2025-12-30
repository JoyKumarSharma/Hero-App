import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addItem } from '../../utilities/localStorage';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const AppDetails = () => {
    const { appsId } = useParams();
    const data = useLoaderData();
    const [app, setApp] = useState(null);

    useEffect(() => {
        const selected = data.find(item => item.id === parseInt(appsId));
        setApp(selected);
    }, [data, appsId]);

    if (!app) return <div className="text-center mt-20 text-2xl">Application Details Loading...</div>;

    const barColors = ['#F97316', '#FB923C', '#FDBA74', '#FED7AA', '#FFEDD5'];

    return (
        <div className="max-w-6xl mx-auto py-12 px-6">
            <div className="flex flex-col lg:flex-row gap-12 items-start bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                <div className="w-full lg:w-72 h-72 bg-gray-50 rounded-3xl p-6 flex items-center justify-center">
                    <img src={app.image} className="max-h-full max-w-full object-contain" alt={app.title} />
                </div>
                
                <div className="flex-1 space-y-6">
                    <h1 className="text-5xl font-extrabold text-gray-900">{app.title}</h1>
                    <p className="text-indigo-600 text-2xl font-semibold italic">By {app.companyName}</p>
                    
                    <div className="grid grid-cols-3 gap-6 py-8 border-y border-gray-100">
                        <div className="text-center">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Downloads</p>
                            <p className="text-3xl font-black text-gray-800">{app.downloads}</p>
                        </div>
                        <div className="text-center border-x border-gray-100">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Rating</p>
                            <p className="text-3xl font-black text-gray-800">{app.ratingAvg}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Storage</p>
                            <p className="text-3xl font-black text-gray-800">{app.size}MB</p>
                        </div>
                    </div>

                    <button 
                        onClick={() => addItem(app.id)}
                        className="btn bg-emerald-500 hover:bg-emerald-600 text-white border-none rounded-2xl px-12 py-4 h-auto text-xl font-bold transition-all shadow-lg"
                    >
                        Get App Now
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-16">
                <div className="lg:col-span-2 bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800">User Experience Analysis</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={app.ratings}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={80} tick={{fill: '#6B7280'}} />
                                <Tooltip cursor={{fill: 'rgba(249, 115, 22, 0.05)'}} />
                                <Bar dataKey="count" radius={[0, 20, 20, 0]}>
                                    {app.ratings.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={barColors[index % barColors.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-gradient-to-br from-indigo-50 to-white p-10 rounded-[40px] shadow-sm border border-gray-100">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800">Summary</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        {app.description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;