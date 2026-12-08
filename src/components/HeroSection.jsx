import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import "./home.css";

const slides = [
  {
    image: "/images/HeroBanner/BLR1.jpg",
    eyebrow: "A CHURCH FOR EVERY SEASON",
    title: <>Find your place.<br />Grow in <em>grace.</em></>,
    description:
      "A welcoming community in the heart of Koramangala, worshipping God in Spirit and in Truth.",
    imageAlt: "Bengaluru at golden hour",
  },
  {
    image: "/images/HeroBanner/home2.jpg",
    eyebrow: "FAITH IS BETTER TOGETHER",
    title: <>Known by love.<br />Growing <em>together.</em></>,
    description:
      "Come as you are and find a community ready to walk alongside you in faith.",
    imageAlt: "The Church of God Koramangala community",
  },
  {
    image: "/images/HeroBanner/BLR2.jpg",
    eyebrow: "ROOTED IN BENGALURU",
    title: <>A place to belong.<br />A faith to <em>share.</em></>,
    description:
      "Join us for uplifting worship, meaningful fellowship, and the hope of the Gospel.",
    imageAlt: "Bengaluru's Vidhana Soudha",
  },
  {
    image: "/images/HeroBanner/BLR3.jpg",
    eyebrow: "YOU ARE ALWAYS WELCOME",
    title: <>Make room for<br /><em>something</em> beautiful.</>,
    description:
      "Whatever your story, there is a seat for you and a place to call home here.",
    imageAlt: "Bengaluru city lights at night",
  },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = slides[activeSlide];

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const goToSlide = (direction) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section className="cog-hero" aria-roledescription="carousel" aria-label="Welcome to Church of God Koramangala">
      <AnimatePresence initial={false}>
        <motion.div
          key={active.image}
          className="cog-hero__image"
          style={{ backgroundImage: `url("${active.image}")` }}
          role="img"
          aria-label={active.imageAlt}
          initial={reduceMotion ? false : { opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.2 }, scale: { duration: 8, ease: "linear" } }}
        />
      </AnimatePresence>

      <div className="cog-hero__shade" />
      <div className="cog-hero__glow" aria-hidden="true" />
      <div className="cog-hero__grain" aria-hidden="true" />

      <div className="cog-hero__inner">
        <motion.div
          className="cog-hero__copy"
          key={`copy-${activeSlide}`}
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cog-eyebrow cog-hero__eyebrow">
            <span className="cog-eyebrow__line" />
            {active.eyebrow}
          </div>
          <h1 className="cog-hero__title">{active.title}</h1>
          <p className="cog-hero__description">{active.description}</p>
          <div className="cog-hero__actions">
            <Link className="cog-button cog-button--gold" to="/contact">
              Plan your visit <ArrowRight size={17} />
            </Link>
            <Link className="cog-hero__text-link" to="/about">
              Discover our church <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </motion.div>

        <motion.aside
          className="cog-hero__visit-card"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div className="cog-hero__visit-heading">
            <span className="cog-hero__visit-icon"><MapPin size={16} /></span>
            <span>JOIN US THIS SUNDAY</span>
          </div>
          <p>Worship together.<br /><strong>Make yourself at home.</strong></p>
          <Link to="/contact" aria-label="See service times and directions">
            Service times & directions <ArrowRight size={15} />
          </Link>
        </motion.aside>
      </div>

      <div className="cog-hero__bottom">
        <a className="cog-hero__scroll" href="#welcome">
          <span className="cog-hero__scroll-icon"><ArrowDown size={14} /></span>
          <span>SCROLL TO EXPLORE</span>
        </a>

        <div className="cog-hero__controls" aria-label="Carousel controls">
          <span className="cog-hero__count">
            <strong>0{activeSlide + 1}</strong><i />0{slides.length}
          </span>
          <div className="cog-hero__progress">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.image}
                className={`cog-hero__dot${index === activeSlide ? " is-active" : ""}`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                aria-current={index === activeSlide ? "true" : undefined}
              />
            ))}
          </div>
          <button type="button" className="cog-hero__arrow" onClick={() => goToSlide(-1)} aria-label="Previous slide">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="cog-hero__arrow" onClick={() => goToSlide(1)} aria-label="Next slide">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
