import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export const Swiper = ({data}) => {
    const settings = {
        dots: true,
        adaptiveHeight: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 1000,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true
    };

    return (
        <div className='w-full px-3'>
            <div className="pt-3 text-center">
                <h1 className='text-blue-700 md:text-5xl text-3xl font-bold pb-2'>{data.head}</h1>
                <p>{data.description}<span className='text-orange-500 font-bold text-[12px]'>{data.middle}</span>{data.last}</p>
            </div>
            <div className="mb-8 p-4 cursor-pointer mt-5">
                <Slider {...settings}>
                    {data?.images.map((src, index) => (
                        <div key={index} className="px-1">
                            <img
                                src={src}
                                alt={`Slide ${index + 1}`}
                                className="w-full h-80 object-fit rounded-lg shadow-md slider-banner"
                            />
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    )
}
