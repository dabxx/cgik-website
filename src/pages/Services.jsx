import React from "react";
import { ArrowRight, BookOpen, Clock3, Heart, Music2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import "../components/home.css";

const gatherings = [
  {
    day: "Friday",
    date: "A moment to pause",
    icon: Heart,
    services: [{ name: "Fasting Prayer", time: "10:30 AM – 1:00 PM" }],
  },
  {
    day: "Saturday",
    date: "Growing in faith",
    icon: BookOpen,
    services: [
      { name: "Youth Prayer Cell", time: "7:00 PM – 9:00 PM" },
      { name: "Prayer & Bible Study", time: "7:30 PM – 9:00 PM" },
    ],
  },
  {
    day: "Sunday",
    date: "Worship together",
    icon: Music2,
    services: [
      { name: "English Worship", time: "9:00 AM – 10:00 AM" },
      { name: "Malayalam Worship", time: "10:00 AM – 12:30 PM" },
      { name: "Sunday School", time: "9:00 AM – 10:00 AM" },
      { name: "Youth Meeting (YPE)", time: "3rd Sunday · 12:00 PM – 1:00 PM" },
    ],
  },
];

const Services = () => (
  <div className="cog-page cog-services">
    <PageIntro
      eyebrow="GATHER WITH US"
      title={<>Come worship.<br /><em>Stay connected.</em></>}
      description="Church is a spiritual family that builds one another up and encourages us to become more like Christ. We’d love for you to be part of our fellowship in Bengaluru."
      image="/images/HeroBanner/BLR1.jpg"
    />

    <section className="cog-services__content" id="page-content">
      <div className="cog-page-container">
        <Reveal className="cog-page-section-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />WEEKLY GATHERINGS</div>
          <h2>Make room for <em>community.</em></h2>
          <p>There’s something special about showing up for one another. Find a gathering that works for you.</p>
        </Reveal>

        <div className="cog-services__grid">
          {gatherings.map(({ day, date, icon: Icon, services }, index) => (
            <Reveal className={`cog-services__day cog-services__day--${day.toLowerCase()}`} key={day} delay={index * 0.1}>
              <div className="cog-services__day-top">
                <span className="cog-services__day-icon"><Icon size={20} /></span>
                <span className="cog-services__day-index">0{index + 1} / WEEKLY</span>
              </div>
              <p className="cog-services__day-kicker">{date}</p>
              <h3>{day}</h3>
              <div className="cog-services__events">
                {services.map((service) => (
                  <div className="cog-services__event" key={service.name}>
                    <span className="cog-services__event-dot" />
                    <div><h4>{service.name}</h4><p><Clock3 size={13} />{service.time}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="cog-services__welcome">
          <div className="cog-services__welcome-mark"><Music2 size={20} /></div>
          <div>
            <span className="cog-eyebrow">YOUR FIRST VISIT</span>
            <h3>Come as you are. <em>You’re welcome here.</em></h3>
            <p>Have a question before you join us? We’d be happy to help you plan your visit.</p>
          </div>
          <Link className="cog-button cog-button--dark" to="/contact">Get in touch <ArrowRight size={16} /></Link>
        </Reveal>
      </div>
    </section>
  </div>
);

export default Services;
