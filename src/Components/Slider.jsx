import React from "react";
import { NavLink } from "react-router-dom";
import Slider from "react-slick"; // Ensure this is imported from react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSlider = () => {
  const settings = {
    dots: true,
    // infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: true,
    fade: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const carouselImages = [
    { src: "/public/assets/img/hero-bg.jpg" },
    { src: "/public/assets/img/hero-bg-2.jpg" },
    { src: "/public/assets/img/hero-bg-3.jpg" },
  ];

  return (
    <div className="hero-area">
      <Slider {...settings}>
        {carouselImages.map((image, index) => (
          <div key={index} className="carousel-slide">
            <div
              className="carousel-slide-content"
              style={{
                backgroundImage: `url(${image.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "800px",
              }}
            >
              <div className="container">
                <div className="row">
                  <div className="col-lg-9 offset-lg-2 text-center">
                    <div className="hero-text">
                      <div className="hero-text-tablecell">
                        <p className="subtitle">Fresh & Organic</p>
                        <h1>Delicious Seasonal Fruits</h1>
                        <div className="hero-btns">
                          <NavLink to="/shop" className="boxed-btn">
                            Fruit Collection
                          </NavLink>
                          <NavLink to="/contact" className="bordered-btn">
                            Contact Us
                          </NavLink>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;
