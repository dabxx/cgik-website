import React from "react";
import { ArrowRight, BookOpen, Cross, Users } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import "../components/home.css";

const visionPoints = [
  "To Know Jesus and make HIM Known",
  "To equip every believer in our Church to be an effective witness for Jesus Christ",
  "Every believer should grow in spiritual stature, being ready at all times to share the reason of their hope with others",
  "To systematically develop Christian Leadership and other spiritual gifts that God has endowed in the Church",
  "To take up the core calls to be vibrant hubs of strong Christian fellowship acting as focal points for caring for the needs and concerns of every believer",
];

const beliefPoints = [
  "The inerrancy and infallibility of the Bible.",
  "The virgin birth and spotless deity of Christ.",
  "The atoning sacrifice of Christ's death for the sins of the world.",
  "The literal resurrection of the body.",
  "Christ's second coming in bodily form to earth.",
];

const doctrinalCommitments = [
  { title: "Repentance", scripture: "Mark 1:15; Luke 13:3; Acts 3:19" },
  { title: "Justification", scripture: "Romans 5:1; Titus 3:7" },
  { title: "Regeneration", scripture: "Titus 3:5" },
  { title: "New Birth", scripture: "John 3:3; 1 Peter 1:23; 1 John 3:9" },
  { title: "Sanctification", scripture: "1 Thessalonians 5:23; 1 Corinthians 6:11; 1 Corinthians 1:30; 1 Thessalonians 4:3; Hebrews 13:12" },
  { title: "Holiness", scripture: "Luke 1:75; 1 Thessalonians 4:7; Hebrews 12:14" },
  { title: "Water Baptism", scripture: "Matthew 28:19; Mark 16:16; John 3:23; Acts 8:36, 38" },
  { title: "Baptism with the Holy Ghost", description: "Subsequent to cleansing; the enduement of power for service.", scripture: "Luke 24:49, 53; Acts 1:4-8" },
  { title: "The Speaking in Tongues", scripture: "Mark 16:17; Acts 2:4; Acts 10:44-46; Acts 19:1-7" },
  { title: "Spiritual Gifts", scripture: "1 Corinthians 12:1, 7-10, 28; 1 Corinthians 14" },
  { title: "Signs Following Believers", scripture: "Mark 16:17-20; Romans 15:18, 19; Hebrews 2:4" },
  { title: "Fruit of the Spirit", scripture: "Romans 6:22; Galatians 5:22, 23; Ephesians 5:9; Philippians 1:11" },
  { title: "Divine Healing", scripture: "Isaiah 53:4, 5; Matthew 8:16, 17; Mark 16:18; James 5:14, 15; 1 Peter 2:24" },
  { title: "The Lord's Supper", scripture: "Luke 22:17-20; 1 Corinthians 11:23-26" },
  { title: "Washing the Saints feet", scripture: "John 13:4-17; 1 Timothy 5:10" },
  { title: "Tithing and Giving", scripture: "Genesis 14:18-20; Hebrews 7:8; Malachi 3:10; Luke 11:42; 1 Corinthians 16:2; 2 Corinthians 9:6-7; 2 Corinthians 8:12" },
  { title: "Restitution", description: "Where possible.", scripture: "Matthew 3:8; Luke 19:8, 9" },
  { title: "The Premillennial Second Coming of Jesus", description: "First, to resurrect the dead saints and to catch away the living saints to Him in the air. Second, to reign on the earth a thousand years", scripture: "1 Thessalonians 4:15-17; 1 Corinthians 15:51-52; Zechariah 14:4; 1 Thessalonians 4:14-2; Thessalonians 1:7-10; Jude 14, 15; Revelation 5:10; 19:11-21; 20:4-6" },
  { title: "The Resurrection", scripture: "John 5:28, 29; Acts 24:15; Revelation 20:5, 6" },
  { title: "Eternal Life for the Righteous", scripture: "Matthew 25:46; Luke 18:30; John 10:28; Romans 6:22; 1 John 5:11-13" },
  { title: "Eternal Punishment for the Wicked", description: "No liberation nor annihilation.", scripture: "Matthew 25:41-46; Mark 3:29; 2 Thessalonians 1:8, 9; Revelation 20:10, 15; 21:8" },
];

const declarationOfFaith = [
  "In the verbal inspiration of the Bible.",
  "In one God eternally existing in three persons, namely: the Father, Son, and Holy Ghost.",
  "That Jesus Christ is the only begotten Son of the Father, conceived of the Holy Ghost, and born of the virgin Mary. That Jesus was crucified, buried, and raised from the dead. That He ascended to heaven and today stands at the right hand of the Father as the Intercessor for us.",
  "That all mankind by nature is depraved and destitute of the glory of God and has come short of God's original purpose for man. That all have sinned and are in need of salvation. That salvation is by grace through faith in Jesus Christ.",
  "That all who believe on Jesus Christ are justified on the grounds of His shed blood and, therefore, saved by grace through faith.",
  "In sanctification subsequent to the new birth, through faith in the blood of Christ, through the Word, and by the Holy Ghost.",
  "Holiness to be God's standard of living for His people.",
  "In the baptism with the Holy Ghost subsequent to a clean heart.",
  "In speaking with other tongues as the Spirit gives utterance and that it is the initial evidence of the baptism in the Holy Ghost.",
  "In water baptism by immersion, and all who repent should be baptized in the name of the Father, and of the Son, and of the Holy Ghost.",
  "Divine healing is provided for all in the atonement.",
  "In the Lord's Supper and washing of the saints' feet.",
  "In the premillennial second coming of Jesus. First, to resurrect the righteous dead and to catch away the living saints to Him in the air. Second, to reign on the earth a thousand years.",
  "In the bodily resurrection, eternal life for the righteous, and eternal punishment for the wicked.",
];

const About = () => (
  <div className="cog-page cog-about">
    <PageIntro
      eyebrow="WHO WE ARE"
      title={<>A family of faith,<br /><em>rooted in hope.</em></>}
      description="Church of God Koramangala is a community learning to follow Jesus, care for one another, and share the hope of the Gospel in Bengaluru."
      image="/images/HeroBanner/home2.jpg"
    />

    <section className="cog-about__vision" id="page-content">
      <div className="cog-page-container">
        <Reveal className="cog-about__vision-intro">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />OUR HEART & OUR HOPE</div>
          <h2>To know Jesus.<br /><em>To make Him known.</em></h2>
          <p>Koramangala Church of God is part of the Church of God (Cleveland, Tennessee). Led by Pastor Nebu Yohannan, we worship God in Spirit and Truth and welcome you to grow, connect, and live with purpose in Christ.</p>
        </Reveal>

        <div className="cog-about__vision-list">
          {visionPoints.map((point, index) => (
            <Reveal className="cog-about__vision-item" key={point} delay={index * 0.06}>
              <span>0{index + 1}</span><p>{point}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="cog-about__beliefs">
      <div className="cog-page-container">
        <Reveal className="cog-page-section-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />WHAT WE BELIEVE</div>
          <h2>Grounded in the <em>Word.</em></h2>
          <p>The Church of God holds to the foundational Christian doctrines and the enduring truth of Scripture.</p>
        </Reveal>
        <div className="cog-about__belief-grid">
          {beliefPoints.map((belief, index) => (
            <Reveal className="cog-about__belief-card" key={belief} delay={index * 0.07}>
              <span className="cog-about__belief-icon">{index === 0 ? <BookOpen size={18} /> : <Cross size={18} />}</span>
              <span className="cog-about__belief-number">0{index + 1}</span>
              <p>{belief}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="cog-about__doctrines">
      <div className="cog-page-container">
        <Reveal className="cog-page-section-heading cog-page-section-heading--center">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />OUR FOUNDATION</div>
          <h2>Doctrinal <em>commitments.</em></h2>
          <p>Core beliefs of the denomination as outlined in Scripture.</p>
        </Reveal>
        <div className="cog-about__doctrine-grid">
          {doctrinalCommitments.map((doctrine, index) => (
            <Reveal className="cog-about__doctrine" key={doctrine.title} delay={(index % 4) * 0.045}>
              <span>0{index + 1}</span>
              <div>
                <h3>{doctrine.title}</h3>
                {doctrine.description && <p>{doctrine.description}</p>}
                <small>{doctrine.scripture}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="cog-about__declaration">
      <div className="cog-page-container">
        <Reveal className="cog-page-section-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />THE CHURCH OF GOD</div>
          <h2>Our declaration<br />of <em>faith.</em></h2>
          <p>We believe the whole Bible to be completely and equally inspired and the written Word of God.</p>
        </Reveal>
        <div className="cog-about__declaration-list">
          {declarationOfFaith.map((belief, index) => (
            <Reveal className="cog-about__declaration-item" key={belief} delay={(index % 3) * 0.05}>
              <span>{String(index + 1).padStart(2, "0")}</span><p>{belief}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="cog-page-cta">
      <div className="cog-page-cta__orb" aria-hidden="true" />
      <Reveal className="cog-page-cta__content">
        <span className="cog-eyebrow"><span className="cog-eyebrow__line" />THERE’S A PLACE FOR YOU</span>
        <h2>Faith grows <em>together.</em></h2>
        <p>Come meet the community and find your place at Church of God Koramangala.</p>
        <Link className="cog-button cog-button--gold" to="/contact">Plan your visit <ArrowRight size={17} /></Link>
      </Reveal>
      <Users className="cog-page-cta__icon" aria-hidden="true" />
    </section>
  </div>
);

export default About;
