import React, { useState } from "react";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import "./home.css";

const UPLOADS_PLAYLIST_ID = "UUJIFT1sIKzfzcqTyZBVXivg";
const videoCount = 3;

const YouTubeVideosSection = () => {
  const [selectedVideoIndex, setSelectedVideoIndex] = useState(0);
  const channelUrl = `https://www.youtube.com/channel/${UPLOADS_PLAYLIST_ID.replace("UU", "UC")}`;
  const playerUrl = `https://www.youtube.com/embed?listType=playlist&list=${UPLOADS_PLAYLIST_ID}&index=${selectedVideoIndex + 1}&autoplay=0&rel=0&modestbranding=1`;

  return (
    <section className="cog-sermons">
      <div className="cog-sermons__inner">
        <div className="cog-sermons__heading">
          <div>
            <div className="cog-eyebrow"><span className="cog-eyebrow__line" />WORDS TO CARRY WITH YOU</div>
            <h2>Worship &amp; <em>the Word.</em></h2>
          </div>
          <p>Catch up on a recent service or spend a little time in the Word with us.</p>
        </div>

        <div className="cog-sermons__layout">
          <div className="cog-sermons__player">
            <iframe
              src={playerUrl}
              title={`Church of God Koramangala service ${selectedVideoIndex + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
            <div className="cog-sermons__player-caption">
              <span><span className="cog-sermons__live-dot" />LATEST MESSAGE</span>
              <a href={channelUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <div className="cog-sermons__playlist">
            <h3>Recent services</h3>
            <p>Take a moment and join us in worship.</p>
            <div className="cog-sermons__items">
              {Array.from({ length: videoCount }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  className={`cog-sermons__item${selectedVideoIndex === index ? " is-active" : ""}`}
                  onClick={() => setSelectedVideoIndex(index)}
                  aria-pressed={selectedVideoIndex === index}
                >
                  <span className="cog-sermons__item-play"><Play size={14} fill="currentColor" /></span>
                  <span className="cog-sermons__item-copy">
                    <strong>{index === 0 ? "Latest Sunday service" : `Sunday service ${index + 1}`}</strong>
                    <span>Church of God · Koramangala</span>
                  </span>
                  <span className="cog-sermons__item-number">0{index + 1}</span>
                </button>
              ))}
            </div>
            <a className="cog-sermons__channel" href={channelUrl} target="_blank" rel="noopener noreferrer">
              <Youtube size={16} /> Explore our YouTube channel <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeVideosSection;
