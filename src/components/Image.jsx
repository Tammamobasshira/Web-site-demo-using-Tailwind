const Image = () => {
  return (
    <header className="bg-slate-100 w-full h-auto flex lg:flex-row-reverse flex-wrap-reverse">
        <img className="w-[100%] p-8 h-full flex place-content-center md:p[10%] md:pl-[10%] md:w-[85%] lg:w-[55%] lg:place-self-end lg:pr-[80px] lg:pt-[75px]" src="https://pwskills.com/images/homePage/homepage-degree.webp" alt="" />
        <img alt="bot" className="w-18 h-18 flex place-self-end pr-4 fixed bottom-12 right-0 md:bottom-8 md:right-0" src="https://pwskills.com/_next/static/media/PWskillsBot.636d0b3f.svg" loading="lazy" decoding="async"/>
        <div className="p-5 lg:p-0 lg:pt-2 lg:w-[38%] flex flex-wrap">
            <div className="mb-0">
            <p className="mb-2 font-bold flex text-left text-lg lg:text-center md:text-[22px] lg:pt-[20%]">IIT & IIM Online Programs</p>
            <p className="mb-2 flex flex-wrap font-sans font-semibold pb-3 text-slate-700 sm:text-[35px] py-[7px] text-3xl sm:text-center lg:text-left">Where <span className="pb-3 ml-[5px] mr-[5px] bg-gradient-to-bl from-red-300 to-fuchsia-700 bg-clip-text text-transparent leading-tight md:leading-8 "> Learning</span>Meets The Expectation</p>
            <p className="mb-2 text-slate-600 pb-4 sm:text-center lg:p-0 lg:text-left">At PW Skills, we are Revolutionising your journey of stepping your first foot into your Career through our college programs with partnering up with Top Tier Colleges</p>
            </div>
            <div className="md:h-[15px] h-auto flex flex-row sm:flex-wrap m-auto lg:m-0">
                <button className="w-[160px] py-2 px-3 mb-2 bg-red-400 text-white hover:bg-red-500 text-sm md:text-base font-semibold rounded-md flex justify-center font-nunitoSans cursor-pointer mx-auto">Explore Courses</button>
                <button className="w-[200px] ml-2 opacity-100 border border-orange-500 text-orange-500 hover:text-orange-600 hover:border-orange-600 text-[15px] py-[9px]  rounded-md flex justify-center font-sans cursor-pointer mx-auto font-semibold px-1">Talk to counsellor <img className="pl-2 w-[23px] h-[23px]" src="https://pwskills.com/_next/static/media/call.0887f2c7.svg" alt="" /></button>
            </div>
        </div>
       

        </header>
  );
};

export default Image;