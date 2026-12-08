import React from "react";
import "./home.css";

const Loading = () => (
  <div className="cog-loading" role="status" aria-live="polite">
    <div>
      <div className="cog-loading__mark">
        <img src="/images/logo.png" alt="" />
      </div>
      <p>PREPARING YOUR VISIT</p>
    </div>
  </div>
);

export default Loading;
