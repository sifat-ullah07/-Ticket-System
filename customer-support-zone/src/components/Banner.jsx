import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
    return (
        <div className="flex flex-col md:flex-row gap-4 p-6">
            <div className="flex-1 bg-gradient-to-r from-purple-500 to-purple-700 text-white rounded-lg p-6 shadow">
                <p className="uppercase text-sm">In-Progress</p>
                <p className="text-4xl font-bold mt-2">{inProgressCount}</p>
            </div>
            <div className="flex-1 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-lg p-6 shadow">
                <p className="uppercase text-sm">Resolved</p>
                <p className="text-4xl font-bold mt-2">{resolvedCount}</p>
            </div>
        </div>
    );
};

export default Banner;
