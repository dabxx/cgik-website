import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./home.css";

const PageIntro = ({ eyebrow, title, description, image, anchor = "page-content" }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="cog-page-hero">
      {image && (
        <div
          className="cog-page-hero__image"
          style={{ backgroundImage: `url("${image}")` }}
          aria-hidden="true"
        />
      )}
      <div className="cog-page-hero__shade" aria-hidden="true" />
      <div className="cog-page-hero__rings" aria-hidden="true" />
      <div className="cog-page-hero__inner">
        <motion.div
          className="cog-page-hero__content"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="cog-page-hero__breadcrumb">
            <Link to="/home">Home</Link><ArrowRight size={12} /><span>{eyebrow}</span>
          </div>
          <div className="cog-eyebrow cog-page-hero__eyebrow"><span className="cog-eyebrow__line" />{eyebrow}</div>
          <h1>{title}</h1>
          <p>{description}</p>
        </motion.div>
        <a className="cog-page-hero__scroll" href={`#${anchor}`} aria-label="Scroll to page content">
          <ArrowDown size={16} />
        </a>
        <span className="cog-page-hero__index" aria-hidden="true">CGI <i /> BENGALURU</span>
      </div>
    </section>
  );
};

export default PageIntro;
