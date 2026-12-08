import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../components/home.css";

const NotFound = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="cog-not-found">
      <div className="cog-not-found__orbit" aria-hidden="true" />
      <motion.div
        className="cog-not-found__content"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span>CHURCH OF GOD · KORAMANGALA</span>
        <h1>404</h1>
        <h2>This page wandered off.</h2>
        <p>We can’t find what you’re looking for, but there’s always a way home.</p>
        <Link className="cog-button cog-button--gold" to="/home"><ArrowLeft size={16} /> Back to home <ArrowRight size={15} /></Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
