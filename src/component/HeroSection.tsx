

const HeroSection: React.FC = () => {

    return(
        <main className="p-4 ">
            <div className="w-full rounded-2xl gap-4 md:gap-12 flex flex-col md:flex-row bg-gradient-to-b from-[#afa979] via-[#d8d5bd] to-[#fefefe] border-b-6 border-[#d8d3b9] p-8 md:px-12 md:py-20">
                {/* text section */}
                <div className="w-full md:w-1/2">
                      <img src="Rated-img.png" alt="rated image" className="w-62 h-14 align-middle" />
                      <h1 className="text-8xl md:text-[10rem] font-sans mt-3">Events</h1>
                      <div className="border-y border-[#bcb790] mt-8 ">
                        <h1 className="text-lg md:text-2xl font-sans mt-4 ">Easily Add And Organize Events, With Notifications <br className="hidden md:block"/>
                        To Keep Everyone Engaged</h1>
                             <img src="img1.png" alt="rated image" className="w-82 h-16 align-middle my-5" />  
                      </div>
                      <div className="flex gap-2 mt-6 md:mt-10 text-sm md:text-lg">
                        <button className="bg-[#010101] text-[#d6d3d3] py-2 px-3  rounded-full ">Download - it's Free</button>
                        <button className="border-2 border-[#cbcbcb] text-[#1d1c1c] py-2 px-3 md:px-6 md:py-3  rounded-full ">Schedule A Meeting</button>
                      </div>
                </div>

                {/* image section */}
                <div className="w-full md:w-1/2">
                 <img src="hero-img.png" alt="hero image" className="w-full h-full" />
                </div>
            </div>
             <img src="brand-img.png" alt="brand image" className="w-full h-full mt-6" />
        </main>
    )
}

export default HeroSection