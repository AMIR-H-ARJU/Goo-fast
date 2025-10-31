import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Carousel styles
import pic1 from '../../assets/banner/delll.jpg'
// import pic3 from '../../assets/banner/pic3.webp'
const Carosel = () => {
    // const onChange = (index) => {
    //     console.log("Changed to slide:", index);
    // };

    // const onClickItem = (index) => {
    //     console.log("Clicked on slide:", index);
    // };

    // const onClickThumb = (index) => {
    //     console.log("Clicked on thumbnail:", index);
    // };

    return (
        <div className="-carousel">
            <Carousel
                showArrows={true}
                // autoPlay
                interval={2500}       // Auto-slide every 1.5 seconds
                infiniteLoop
                showThumbs={true}
                showStatus={false}     // optional: hides the slide count
            // onChange={onChange}
            // onClickItem={onClickItem}
            // onClickThumb={onClickThu/mb}
            >
                <div data-aos="fade-in" className="bg-no-repeat bg-cover w-full h-156" style={{ backgroundImage: `url(${pic1})` }}>
                    <div className="bg-linear-to-t from-sky-500/40 z-2 h-156">
                        <div data-aos="fade-right"
                            className="w-72 h-72 bg-gradient-to-r from-indigo-700 from-10% via-sky-500 via-30% to-emerald-500 to-90% translate-y-59 translate-x-30 shadow-xl"
                            style={{ clipPath: "polygon(18% 0, 75% 21%, 45% 38%, 19% 51%)" }}
                        >
                        </div>
                        <div className="-translate-x-50 -translate-y-20 ">
                            <h2 data-aos="fade-out" className="text-4xl font-bold text-white ml-35 uppercase">We Make Sure Parcel Arrives</h2>
                                                     
                            <h2 data-aos="fade-left" className="text-6xl font-bold text-cyan-600 uppercase mt-2"><span className='text-5xl mr-50'> On Time </span></h2>
                            <h2 className="text-4xl font-bold text-cyan-600 uppercase mt-2 ml-59"><span className='text-5xl mr-50 font-bold'> Delivered With </span></h2>
                            <h2  className="text-4xl font-bold text-white mr-15 mt-2 uppercase">-- No fuss</h2>
                            <h2   className="text-4xl text-white font-bold uppercase mt-2 ml-12">Faster Ever --</h2>
                             </div>
                    </div>
                    {/* <p className="legend">Legend 1</p> */}
                </div>
                {/* <div className="bg-no-repeat bg-cover w-full " style={{ backgroundImage: `url(${pic1})` }}>
                    <div className="bg-linear-to-t from-sky-500/40 z-2 h-150">

                    </div>
                    <p className="legend">Legend 1</p>
                </div>
                <div className="bg-no-repeat bg-cover w-full " style={{ backgroundImage: `url(${pic1})` }}>
                    <div className="bg-linear-to-t from-sky-500/40 z-2 h-150">

                    </div>
                    <p className="legend">Legend 1</p>
                </div>
                <div className="bg-no-repeat bg-cover w-full " style={{ backgroundImage: `url(${pic1})` }}>
                    <div className="bg-linear-to-t from-sky-500/40 z-2 h-150">

                    </div>
                    <p className="legend">Legend 1</p>
                </div> */}


            </Carousel>
        </div>
    );
};

export default Carosel;
// A stop watch function
// function createStopwatch() {
//   let startTime = 0;
//   let running = false;

//   return {
//     start: function() {
//       if (!running) {
//         startTime = Date.now();
//         running = true;
//         console.log("Stopwatch started...");
//       }
//     },
//     stop: function() {
//       if (running) {
//         const elapsed = Date.now() - startTime;
//         running = false;
//         console.log(`Stopwatch stopped. Time: ${elapsed} ms`);
//         return elapsed;
//       } else {
//         console.log("Stopwatch is not running.");
//         return 0;
//       }
//     },
//     reset: function() {
//       startTime = 0;
//       running = false;
//       console.log("Stopwatch reset.");
//     }
//   };
// }

// // Usage
// const stopwatch = createStopwatch();
// stopwatch.start();

// setTimeout(() => {
//   stopwatch.stop(); // shows time after 2 seconds
// }, 2000);
