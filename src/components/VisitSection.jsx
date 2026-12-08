import React from "react";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import "./home.css";

const serviceTimes = [
  { service: "English Service", time: "Sunday · 9:00 AM" },
  { service: "Malayalam Service", time: "Sunday · 10:00 AM" },
  { service: "Sunday School", time: "Sunday · 9:00 AM" },
  { service: "Youth Prayer Cell", time: "Saturday · 7:00 PM" },
];

const VisitSection = () => (
  <section className="cog-visit">
    <div className="cog-visit__inner">
      <div className="cog-visit__welcome">
        <div className="cog-eyebrow"><span className="cog-eyebrow__line" />YOUR FIRST SUNDAY</div>
        <h2>We’ll save<br />you a <em>seat.</em></h2>
        <p>New to church, new to Bengaluru, or just curious? We’d love to meet you. Come as you are—there’s always room at the table.</p>
        <Link className="cog-button cog-button--dark" to="/contact">Come say hello <ArrowRight size={17} /></Link>
      </div>

      <div className="cog-visit__details">
        <div className="cog-visit__times">
          <div className="cog-visit__title">
            <span className="cog-visit__icon"><Clock3 size={18} /></span>
            <h3>Gather with us</h3>
          </div>
          {serviceTimes.map((item) => (
            <div className="cog-visit__time-row" key={item.service}>
              <span>{item.service}</span>
              <strong>{item.time}</strong>
            </div>
          ))}
        </div>

        <div className="cog-visit__contact">
          <div className="cog-visit__title">
            <span className="cog-visit__icon"><MapPin size={18} /></span>
            <h3>Find our church</h3>
          </div>
          <p>#418/8, 80 Feet Road, 6th Block,<br />Near BMTC Bus Depot, Koramangala,<br />Bengaluru, Karnataka 560 095</p>
          <div className="cog-visit__contact-links">
            <a href="tel:+919447093119"><Phone size={15} /> +91 94470 93119</a>
            <a href="mailto:info@cogkoramangala.org"><Mail size={15} /> Get in touch</a>
          </div>
          <a
            className="cog-visit__map"
            href="https://maps.google.com/?q=Church+of+God+Koramangala+Bangalore"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default VisitSection;
