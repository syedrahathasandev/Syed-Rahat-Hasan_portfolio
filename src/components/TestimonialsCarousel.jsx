import { useState } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import Reveal from './Reveal';

function ArrowIcon() {
  return (
    <div className="arrow" aria-hidden="true">
      <div className="arrow-top" />
      <div className="arrow-bottom" />
    </div>
  );
}

export default function TestimonialsCarousel({ copy }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="section pb-0">
      <div className="container">
        <div className="row align-items-center mx-0">
          <div className="col-md-6 col-lg-4 col-xl-3 z-index-2 px-0 mb-5 mb-md-0">
            <div className="px-0 offset-lg-5 offset-xl-0">
              <Reveal variant="fade-right" as="h2" className="testimonials-title my-0 wide-lg">
                {copy.testimonialsPre}
                <span className="text-primary">
                  {copy.testimonialsAccent.split('\n')[0]}
                  <br /> {copy.testimonialsAccent.split('\n')[1]}
                </span>{' '}
                {copy.testimonialsPost.trim()}
              </Reveal>
            </div>
          </div>

          <div className="col-md-6 col-lg-8 col-xl-9 px-0">
            <div className="testimonials-carousel">
              <div key={activeIndex} className="slide-fade">
                <div className="row align-items-center mx-0">
                  <Reveal variant="blur" className="col-lg-6 col-xl-auto px-0 mr-xl-4">
                    <img
                      alt={`${current.name}, ${current.company}`}
                      className="w-100 testimonial-portrait"
                      src={current.image}
                    />
                  </Reveal>
                  <div className="col-lg-6 col-xl-5 offset-xl-1 px-0 pl-lg-30px pl-xl-0 mt-5 mt-lg-0">
                    <div className="quote mb-5">
                      <img alt="" src="/img/quote.png" />
                    </div>
                    <p className="mb-0">{current.quote}</p>
                    <h5 className="mt-4 mb-0">
                      {current.name}
                      <br />{' '}
                      <span className="text-body font-weight-normal">{current.company}</span>
                    </h5>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="owl-prev"
                aria-label="Previous testimonial"
                onClick={handlePrev}
              >
                <ArrowIcon />
              </button>

              <button
                type="button"
                className="owl-next"
                aria-label="Next testimonial"
                onClick={handleNext}
              >
                <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
