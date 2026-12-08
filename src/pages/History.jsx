import React from "react";
import { ArrowUpRight, Church, Cross, Globe2, HeartHandshake } from "lucide-react";
import PageIntro from "../components/PageIntro";
import Reveal from "../components/Reveal";
import "../components/home.css";

const History = () => (
  <div className="cog-page cog-history">
    <PageIntro
      eyebrow="OUR STORY"
      title={<>Faith through<br /><em>every generation.</em></>}
      description="From a small gathering in Tennessee to a church family rooted in Koramangala, this is a story of prayer, perseverance, and God's faithfulness."
      image="/images/history.jpg"
    />

    <section className="cog-history__content" id="page-content">
      <div className="cog-page-container">
        <Reveal className="cog-history__origin">
          <div className="cog-history__origin-year">
            <Cross size={20} />
            <strong>1886</strong>
            <span>BARNEY CREEK<br />MEETING HOUSE</span>
          </div>
          <div className="cog-history__origin-copy">
            <div className="cog-eyebrow"><span className="cog-eyebrow__line" />WHERE OUR STORY BEGINS</div>
            <h2>A small beginning.<br /><em>A worldwide family.</em></h2>
            <p>It was 1886, in a crude meeting house on the <strong>Tennessee–North Carolina border</strong>, where the Church of God traces its roots. A group of eight sincere Christians longed for a closer relationship and life with Christ. They established a new church to restore sound scriptural doctrines, encourage deeper consecration, and promote evangelism and Christian service.</p>
            <p>Twenty-one years after the formation of the Christian Union that evening at the Barney Creek Meeting House, the growing movement established itself permanently as the Church of God.</p>
            <p>From this seemingly insignificant origin has grown one of the most influential worldwide Pentecostal denominations. For over 125 years the Church of God has focused on communicating the Gospel in the power of the Holy Spirit. Today it has a worldwide membership of over 7 million with a presence in nearly 180 countries.</p>
            <div className="cog-history__stats">
              <div><strong>7M+</strong><span>members worldwide</span></div>
              <div><strong>180</strong><span>countries reached</span></div>
              <span className="cog-history__stats-note">A global Pentecostal family sharing the Gospel in the power of the Holy Spirit.</span>
            </div>
          </div>
        </Reveal>

        <Reveal className="cog-history__world">
          <span className="cog-history__world-icon"><Globe2 size={21} /></span>
          <div>
            <div className="cog-eyebrow">THE CALL CONTINUES</div>
            <h2>A movement rooted in <em>mission.</em></h2>
            <p>The call of the Church of God today beckons back to those early days at Barney Creek. Church of God congregations around the globe are experiencing the fire of the Holy Spirit today more than ever. Reports of revivals where hundreds are saved and filled with the Holy Spirit are frequent and ongoing. The call of the Church of God is for world evangelization. It is a call to discipleship and prayer, a call of commitment, and a call for the Church of God to be a channel for Pentecostal revival well into the new millennium.</p>
          </div>
          <a href="https://www.churchofgod.org" target="_blank" rel="noopener noreferrer" aria-label="Visit the Church of God website">
            churchofgod.org <ArrowUpRight size={16} />
          </a>
        </Reveal>

        <Reveal className="cog-history__local-heading">
          <div className="cog-eyebrow"><span className="cog-eyebrow__line" />OUR STORY IN BENGALURU</div>
          <h2>Church of God <em>Koramangala.</em></h2>
          <p>Rooted in the city since 1989, carried forward by faith and the prayers of a church family.</p>
        </Reveal>

        <div className="cog-history__local">
          <Reveal className="cog-history__photo">
            <img src="/images/history.jpg" alt="Church of God Koramangala building" loading="lazy" />
            <span><Church size={15} /> 6TH BLOCK · KORAMANGALA</span>
          </Reveal>

          <div className="cog-history__timeline">
            <Reveal className="cog-history__event">
              <span className="cog-history__event-marker"><HeartHandshake size={16} /></span>
              <div><time>9 APRIL 1989</time><h3>A home becomes a place of worship</h3>
                <p>The history of CGI Koramangala dates back to 9 April 1989, when the first worship service started at Br. P.M. Mathai's residence in Langford Town, Bangalore. Br. P.M. Mathai was a Gulf returnee who had decided to spend his retired life in Bangalore city. He had a great passion to worship our Saviour in his mother tongue, Malayalam, and the Lord used him to pave the foundation stone for the first Church of God mission in Bangalore.</p>
              </div>
            </Reveal>
            <Reveal className="cog-history__event">
              <span className="cog-history__event-marker"><Church size={16} /></span>
              <div><time>THE EARLY YEARS</time><h3>A permanent home takes shape</h3>
                <p>After continuing the worship service at Br. P.M. Mathai's residence for a few months, the gathering moved to a school building, then to a commercial building in and around 5th Block at Koramangala. The congregation faced hardship at these locations. Br. P.M. Mathai donated his land measuring 1,200 square feet, located in 6th Block of Koramangala facing 80 Feet Road, as a gift to the Church of God. In addition, God used him to construct a place to worship along with other members of the congregation.</p>
              </div>
            </Reveal>
            <Reveal className="cog-history__event">
              <span className="cog-history__event-marker"><Cross size={16} /></span>
              <div><time>15 MAY 1994</time><h3>A church dedicated to the Lord</h3>
                <p>Finally, in reply to the steadfast prayer of all members, the then State Overseer of CGI Kerala, State Rev. P.A.V. Sam, inaugurated the church building on 15 May 1994. Since then, we can look back with hearts full of thanks and praise to the Lord who cared for and protected His flock through all these years.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="cog-history__gratitude">
          <span>WITH THANKFUL HEARTS</span>
          <p>We remember with gratitude all the servants of God who have laboured for the growth of this church.</p>
        </Reveal>
      </div>
    </section>
  </div>
);

export default History;
