import React, { useRef, useState } from "react";
import Slider from "react-slick";
import "./CardSlider.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Course_Card } from "./Course_Card/Course_Card";
import { Job_Card } from "./Job_Card/Job_Card";
import { Mentor_Card } from "./Montor_Card/Mentor_Card";
import { GrNext, GrPrevious } from "react-icons/gr";
import { Tutor_card } from "@/pages/Learn/institution/Institute_card/Tutor_card";
import { Study_material } from "@/pages/Learn/institution/Institute_card/Study_material";
import { Live_card } from "@/pages/Learn/institution/Institute_card/Live_card";
import { Institute_Card } from "./Institute_Card/Institute_Card";
import { TopCourse } from "@/pages/Learn/institution/Institute_card/TopCourse";
import { Quiz_card } from "@/pages/Learn/institution/Institute_card/Quiz_card";
import { Govt_Card } from "./Govt_Card/Govt_Card";
import CompetitionCard from "./CompetitionCard/CompetitionCard";

const CardSlider = ({ data, cardType, content }) => {

  
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);

  const previous = () => {
    if (sliderRef.current) sliderRef.current.slickPrev();
  };

  const next = () => {
    if (sliderRef.current) sliderRef.current.slickNext();
  };

  const settings = {
    dots: false,
    infinite: false,
    speed: 900,
    slidesToShow: 4,
    slidesToScroll: 1,
    centerPadding: "0px",
    className: "slider-gap",
    beforeChange: (oldIndex, newIndex) => setCurrentSlide(newIndex),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 600, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  const totalSlides = Array.isArray(data) ? data.length : 0;
  const maxVisibleSlides = settings.slidesToShow;
  const isAtStart = currentSlide === 0;
  const isAtEnd = currentSlide >= totalSlides - maxVisibleSlides;

  const renderCards = () => {
    if (!Array.isArray(data) || data.length === 0) {
      return <p className="text-center text-red-500">No cards available</p>;
    }


    const trimContent = (content, maxLength) =>
      content
        ? content.length > maxLength
          ? `${content.substring(0, maxLength)}...`
          : content
        : "This content is not available";


    return data.map((item, index) => {
      switch (cardType) {
        case "mentor":
          return <Mentor_Card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "course":
          return <Course_Card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "institute":
          return <Institute_Card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "Live":
          return <Live_card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "Tutor":
          return <Tutor_card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "Study":
          return <Study_material key={index} data={{ ...item, title: trimContent(item.title, 20),description: trimContent(item.description, 80) }} />;
        case "Topcourse":
          return <TopCourse key={index} data={{ ...item, title: trimContent(item.title, 20),description: trimContent(item.description, 78) }} />;
        case "Quizseries":
          return <Quiz_card key={index} data={{ ...item, title: trimContent(item.title, 20),description: trimContent(item.description, 78) }} />;
        case "job":
          return <Job_Card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 80) }} />;
        case "govtjob":
          return <Govt_Card key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 65) }} />;
        case "competition":
          return <CompetitionCard key={index} data={{ ...item, title: trimContent(item.title, 20), description: trimContent(item.description, 65) }} />;  
        default:
      }
    });
  };

  return (
    <div className="slider-container w-full">
      <div className="flex justify-between items-center mb-4">
        <div className="flex flex-col ml-3">
          <h1 className="text-3xl max-md:text-2xl max-sm:text-[1.2rem] font-bold text-left">
            <span className="text-gray-600">{content.title.name}</span>
            <span className="text-sky-700"> {content.title.span}</span>
          </h1>

          <p className="text-l mt-2  max-sm:hidden">
            {content.description}
          </p>
        </div>
        <div className="slider-controls flex gap-2">
          {!isAtStart && (
            <button className="shadow-lg border-[1px] p-4 rounded-full cursor-pointer" onClick={previous}>
              <GrPrevious />
            </button>
          )}
          {!isAtEnd && (
            <button className="shadow-lg border-[1px] p-4 rounded-full cursor-pointer" onClick={next}>
              <GrNext />
            </button>
          )}
        </div>
      </div>
      <Slider ref={sliderRef} {...settings}>{renderCards()}</Slider>
    </div>
  );
};

export default CardSlider;
