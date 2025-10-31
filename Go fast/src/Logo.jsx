import React from 'react';
import { FaStudiovinari } from 'react-icons/fa';

const Logo = () => {
    return (
        <div>
            <div className="flex md:gap-1 -translate-y-2 md:translate-x-0 lg:gap-2">
                <h1 
                style={{ fontFamily: "'Bangers', sans-serif" }}
                className="font-bold  text-cyan-100  text-xl -translate-y-3 lg:translate-y-1  md:text-3xl lg:text-5xl tracking-wide">
                    Gooo Fast
                </h1>
                <FaStudiovinari className=" text-2xl -translate-y-3 lg:-translate-y-1 md:text-3xl lg:text-5xl text-white/80" />
            </div>
        </div>
    );
};

export default Logo;