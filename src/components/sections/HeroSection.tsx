import React from 'react';

const HeroSection = () => {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* ASCII Art */}
        <div className="font-mono text-sm md:text-base lg:text-lg text-gray-300 mb-8 leading-tight">
          <div className="flex justify-center">
            <pre className="text-left">
{`                                    M
                                  M   X     K
                              :XX;        O
                            XMM0      :MMW
                                     :MMW
    O.Mx  ,MMM      XMMc  :M.W   .dXMMMMMKl   ,WMMMMMMM,  N
    .MMx  ,MMM    X..Mc   :MMW  .WMN.   cWMX  MMM:
   OMMx   MMM     ..MMc   :MMW  WMMN.    .WMX  MMM:  LXMMMKOO.
   .MMx  .MMc   :M.Mc    :MMW  LMMN.     .:   .:dMM.
  OMMx   LWMMMMNMMMM.c   .M.W   :XMMNKK.MN.  .NMN0OBNMWO
  0MMd     .cl.  .::.   c::;     .:.lc.'    . 'clc.'
KKXWMx.
  :cl:`}
            </pre>
          </div>
        </div>

        {/* Tagline */}
        <h1 className="text-xl md:text-2xl text-white font-light mb-16">
          An Asynchronous Coding Agent
        </h1>

        {/* Scattered Letters */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 text-yellow-400 font-mono text-lg">M</div>
          <div className="absolute top-32 right-20 text-cyan-400 font-mono text-lg">C</div>
          <div className="absolute top-40 left-1/4 text-purple-400 font-mono text-lg">O</div>
          <div className="absolute top-60 right-1/3 text-green-400 font-mono text-lg">N</div>
          <div className="absolute top-80 left-1/3 text-pink-400 font-mono text-lg">K</div>
          <div className="absolute top-96 right-10 text-blue-400 font-mono text-lg">W</div>
          <div className="absolute bottom-40 left-20 text-yellow-400 font-mono text-lg">M</div>
          <div className="absolute bottom-60 right-1/4 text-cyan-400 font-mono text-lg">W</div>
          <div className="absolute bottom-80 left-1/2 text-purple-400 font-mono text-lg">N</div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
