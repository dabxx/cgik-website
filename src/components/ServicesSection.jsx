import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, HeartHandshake, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import "./home.css";

const gatherings = [
  {
    icon: Music2,
    number: "01",
    title: "Worship together",
    description: "Come as you are for heartfelt worship, prayer, and a message rooted in Scripture.",
    time: "Sundays · 9:00 AM",
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Grow in the Word",
    description: "Find space to ask questions, discover the Bible, and grow in your walk with God.",
    time: "Midweek · 7:00 PM",
  },
  {
    icon: HeartHandshake,
    number: "03",
    title: "Find your people",
    description: "Build real friendships across generations in a caring, close-knit church family.",
    time: "All week · All welcome",
  },
];

const ServicesSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="cog-gatherings" id="welcome">
      <div className="cog-gatherings__inner">
        <motion.div
          className="cog-gatherings__intro"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />A COMMUNITY OF FAITH</div>
          <div className="cog-gatherings__heading-row">
            <h2>There’s a place<br />for you <em>here.</em></h2>
            <p>More than a Sunday service. A community where you can belong, find purpose, and grow in faith—together.</p>
          </div>
        </motion.div>

        <div className="cog-gatherings__grid">
          {gatherings.map(({ icon: Icon, number, title, description, time }, index) => (
            <motion.article
              className="cog-gathering-card"
              key={number}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
            >
              <div className="cog-gathering-card__top">
                <span className="cog-gathering-card__icon"><Icon size={21} strokeWidth={1.6} /></span>
                <span className="cog-gathering-card__number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="cog-gathering-card__bottom">
                <span>{time}</span>
                <Link to="/services" aria-label={`Learn about ${title}`}><ArrowUpRight size={17} /></Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
