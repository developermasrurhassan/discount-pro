import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { Link } from "react-router";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

const Slider = () => {
    const [brands, setBrands] = useState([]);

    useEffect(() => {
        fetch('/data/brand.json')
            .then(res => res.json())
            .then(data => setBrands(data))
    }, [])




    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 3
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-4">


            <div className="space-y-30">

                {/* caruousel setion  */}
                <div>
                    <h1 className="text-4xl  mb-10 text-center font-bold" data-aos="fade-up">Trending Brands</h1>
                    <Carousel responsive={responsive}>
                        {
                            brands.map(brand => (
                                <div key={brand._id} className=" card-body w-80  p-5 bg-amber-50 rounded-lg shadow-sm">
                                    <Link to={`/brand/${brand._id}`}>
                                        <img src={brand.brand_logo} alt={brand.brand_name} className="w-full h-45 object-fill" />
                                        <p className="text-2xl text-center font-semibold py-2">{brand.brand_name}</p>
                                        <p className="text-base text-center ">{brand.coupons[0].description}</p>
                                    </Link>
                                </div>
                            ))
                        }

                    </Carousel>
                </div>

                {/* //just logo section  */}

                <h1 className="text-4xl  mb-10 text-center font-bold">Top Brands of Bangladesh</h1>
                <Marquee pauseOnHover={true} gradient={false} speed={100}>
                    <div className="flex items-center space-x-12 py-4"> {/* space-x-12 for horizontal gap */}


                        {brands.map(brand => (
                            <div key={brand._id} className="flex-shrink-0 w-35 h-35 p-2 bg-white rounded-lg shadow-sm">
                                <Link to={`/brand/${brand._id}`}>
                                    <img src={brand.brand_logo} alt={brand.brand_name} className="w-full h-full object-contain" />
                                </Link>
                            </div>
                        ))}
                    </div>

                </Marquee>
            </div>
        </div >
    );
};

export default Slider;