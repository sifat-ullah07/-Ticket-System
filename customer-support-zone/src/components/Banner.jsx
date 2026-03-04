import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
    return (
        <>
            <style>{`
                .wave-pattern {
                    position: relative;
                    overflow: hidden;
                }
                .wave-pattern::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    opacity: 0.15;
                    background-image: repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 35px,
                        rgba(255, 255, 255, 0.2) 35px,
                        rgba(255, 255, 255, 0.2) 70px
                    );
                    pointer-events: none;
                }
                .wave-pattern > * {
                    position: relative;
                    z-index: 1;
                }
            `}</style>
            <div className="flex flex-col md:flex-row gap-4 p-6">
                <div className="flex-1 wave-pattern bg-gradient-to-br from-purple-500 via-purple-600 to-purple-800 text-white rounded-xl p-8 shadow-lg">
                    <p className="uppercase text-sm font-semibold tracking-wide">In-Progress</p>
                    <p className="text-6xl font-bold mt-4">{inProgressCount}</p>
                </div>
                <div className="flex-1 wave-pattern bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600 text-white rounded-xl p-8 shadow-lg">
                    <p className="uppercase text-sm font-semibold tracking-wide">Resolved</p>
                    <p className="text-6xl font-bold mt-4">{resolvedCount}</p>
                </div>
            </div>
        </>
    );
};

export default Banner;
