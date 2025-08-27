// Import required libraries
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Testimonial Component
const Testimonial = () => {
  // Slider settings
  const testimonialSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const logoSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const testimonials = [
    {
      avatar: "/public/assets/img/avaters/avatar1.png",
      name: "Saira Hakim",
      title: "Local shop owner",
      body: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
    },
    {
      avatar: "/public/assets/img/avaters/avatar2.png",
      name: "David Niph",
      title: "Local shop owner",
      body: "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
    },
    {
      avatar: "/public/assets/img/avaters/avatar3.png",
      name: "Jacob Sikim",
      title: "Local shop owner",
      body: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.",
    },
  ];

  const logos = [
    "/public/assets/img/company-logos/1.png",
    "/public/assets/img/company-logos/2.png",
    "/public/assets/img/company-logos/3.png",
    "/public/assets/img/company-logos/4.png",
    "/public/assets/img/company-logos/5.png",
  ];

  return (
    <>
      <div className="testimonial-section mt-150 mb-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1 text-center">
              <Slider {...testimonialSettings}>
                {testimonials.map((testimonial, index) => (
                  <div className="single-testimonial-slider" key={index}>
                    <div className="client-avater">
                      <img
                        src={testimonial.avatar}
                        alt={`Avatar of ${testimonial.name}`}
                      />
                    </div>
                    <div className="client-meta">
                      <h3>
                        {testimonial.name} <span>{testimonial.title}</span>
                      </h3>
                      <p className="testimonial-body">{`"${testimonial.body}"`}</p>
                      <div className="last-icon">
                        <i className="fas fa-quote-right"></i>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </div>
      <section className="shop-banner">
        <div className="container">
          <h3>
            December sale is on! <br /> with big <span className="orange-text">Discount...</span>
          </h3>
          <div className="sale-percent">
            <span>
              Sale! <br /> Upto
            </span>
            50% <span>off</span>
          </div>
          <a href="shop.html" className="cart-btn btn-lg">
            Shop Now
          </a>
        </div>
      </section>
      <div className="logo-carousel-section">
        <div className="container">
          <Slider {...logoSettings}>
            {logos.map((logo, index) => (
              <div className="single-logo-item" key={index}>
                <img src={logo} alt={`Logo ${index + 1}`} />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

export default Testimonial;
