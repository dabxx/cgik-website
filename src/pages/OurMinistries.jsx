import React from "react";
import { ArrowRight, BookOpen, Heart, Send, Users } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import "../components/home.css";

const ministries = [
  {
    title: "Sunday School",
    category: "GROWING IN THE WORD",
    image: "/images/mission/ss-1.jpg",
    alt: "Children gathered for Sunday School",
    icon: BookOpen,
    description: "Sunday school is the foundation stone for the spiritual growth of every child. Surely, the Lord plants the spiritual seed in the heart of our kids. It is a comprehensive way of learning from one another and to receive knowledge from the Bible.",
    note: "The greatest gift, the most precious inheritance that we have to give to our children is our faith.",
  },
  {
    title: "Youth Ministry (YPE)",
    category: "FAITH FOR THE NEXT GENERATION",
    image: "/images/mission/ype-1.jpg",
    alt: "Young people taking part in a church gathering",
    icon: Users,
    description: "In an era where the young generation is being targeted with many spiritual ideas or options, the youth are quick to understand about what is right and wrong. We believe church has a great potential to mold and shape the young minds in the area of right direction rather than preaching, we equip them to understand Gods will about them and to walk in a manner pleasing to our Lord.",
  },
  {
    title: "Ladies Ministry",
    category: "PRAYER & FELLOWSHIP",
    image: "/images/mission/church-3.jpg",
    alt: "Church members sharing fellowship",
    icon: Heart,
    description: "Ladies Ministries (LM) is our back bone of Prayer ministry. The ladies are the ones who run the Christian homes. Since God has blessed them with a soft heart for the family and the needy.",
  },
];

const galleryImages = [
  { src: "/images/mission/church-1.jpg", alt: "Church of God Koramangala congregation" },
  { src: "/images/mission/church-2.jpg", alt: "Church family gathering in Koramangala" },
  { src: "/images/mission/church-3.jpg", alt: "Church members sharing fellowship" },
  { src: "/images/mission/church-4.jpg", alt: "Church of God community group" },
  { src: "/images/mission/ype-1.jpg", alt: "Youth ministry gathering" },
  { src: "/images/mission/ype-2.jpg", alt: "Young people at a church event" },
  { src: "/images/mission/ype-3.jpg", alt: "Youth ministry community activity" },
  { src: "/images/mission/ype-4.jpg", alt: "Youth fellowship at CGI Koramangala" },
  { src: "/images/mission/ss-1.jpg", alt: "Sunday school children learning together" },
  { src: "/images/mission/ss-2.jpg", alt: "Sunday school activity" },
  { src: "/images/mission/ss-3.jpg", alt: "Children sharing a Sunday school moment" },
  { src: "/images/mission/ss-4.jpg", alt: "Sunday school community" },
  { src: "/images/mission/charity-1.jpg", alt: "Church outreach and service" },
  { src: "/images/mission/charity-2.jpg", alt: "Church members serving the community" },
  { src: "/images/mission/charity-3.jpg", alt: "Community mission activity" },
  { src: "/images/mission/charity-4.jpg", alt: "Church outreach gathering" },
];

const Ministries = () => (
  <div className="cog-page cog-ministries">
    <PageIntro
      eyebrow="FAITH IN ACTION"
      title={<>Find your place<br /><em>to make a difference.</em></>}
      description="Every generation has a part to play. Discover the ministries that help our church family grow, serve, and share the love of Christ."
      image="/images/HeroBanner/home2.jpg"
    />

    <section className="cog-ministries__content" id="page-content">
      <div className="cog-page-container">
        <Reveal className="cog-page-section-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />GROWING TOGETHER</div>
          <h2>There’s room for <em>everyone.</em></h2>
          <p>“For the equipping of the saints for the work of the ministry, for the edifying of the body of Christ, till we all come to the unity of the faith and of the knowledge of the Son of God, to a perfect person, to the measure of the stature of the fullness of Christ, that we...may grow up in all things into Him who is the head, that is, Christ.” (Eph. 4:12-15)</p>
        </Reveal>

        <div className="cog-ministries__grid">
          {ministries.map(({ title, category, image, alt, icon: Icon, description, note }, index) => (
            <Reveal className="cog-ministry-card" key={title} delay={index * 0.1}>
              <div className="cog-ministry-card__image-wrap">
                <img className="cog-ministry-card__image" src={image} alt={alt} loading="lazy" />
                <span className="cog-ministry-card__icon"><Icon size={20} /></span>
              </div>
              <div className="cog-ministry-card__body">
                <span className="cog-ministry-card__category">{category}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                {note && <p className="cog-ministry-card__note">{note}</p>}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="cog-ministries__mission">
          <div className="cog-ministries__mission-icon"><Send size={20} /></div>
          <div>
            <div className="cog-eyebrow"><span className="cog-eyebrow__line" />LOVE YOUR NEIGHBOUR</div>
            <h2>Serving with <em>purpose.</em></h2>
            <p>Inspired from the great commandment and authority which God has given us, we have a great passion and call to people who need our help. The Gospel of Jesus Christ has power to heal and transform lives.</p>
          </div>
          <Link to="/contact" aria-label="Contact us about serving"><ArrowRight size={19} /></Link>
        </Reveal>

        <div className="cog-ministries__gallery-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />LIFE AT CGI KORAMANGALA</div>
          <h2>A community that <em>shows up.</em></h2>
        </div>
        <div className="cog-ministries__gallery">
          {galleryImages.map((image, index) => (
            <Reveal className={`cog-ministries__photo cog-ministries__photo--${index % 5}`} key={image.src} delay={(index % 4) * 0.04}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <span className="cog-ministries__photo-number">{String(index + 1).padStart(2, "0")}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Ministries;
