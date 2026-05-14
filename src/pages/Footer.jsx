import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {

const handleShare = async () => {
  const shareData = {
    title: "All Yono Store",
    text: "Download the best Yono gaming apps with signup bonus.",
    url: "https://t.me/allyonogamedwnlod"
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(shareData.url);
      alert("Link copied! You can now share it.");
    }
  } catch (err) {
    console.log("Share failed:", err);
  }
};
  return (
    <div className="footer-wrapper">

      {/* Important Notice */}
      <div className="important-notice">
        <h3>⚠ Important Notice</h3>

        <p>
          <strong>AllYonoGamess.org</strong> do not run or the apps listed here.
          The rummy app can be addictive and risky financially, so use them carefully.
          Only for <strong>18+ people</strong>.
        </p>

        <p>
          Please read our <Link to="/disclaimer">Disclaimer page</Link> and the
          specific disclaimer for each app.
        </p>

        <p>
          <strong>Alert:</strong> Rummy, a skill-based game, is banned in
          Andhra Pradesh, Sikkim, Nagaland, Assam, Arunachal Pradesh,
          Tamil Nadu, Odisha, and Telangana.
        </p>
      </div>

      <h3 className="thanks-text">Thanks For Reading Till...</h3>

      {/* Tags */}
      <div className="tags-bar">
        <span className="tags-title">Tags:</span>
        yono rummy telegram, yono promocode, promo code, bonus code,
        new yono promo code, new promo code yono app
      </div>

      {/* Telegram */}
      <div className="telegram-box">
        <div>📢 Join Our Telegram Channel</div>
        <a
          href="https://t.me/allyonogamedwnlod"
          target="_blank"
          rel="noreferrer"
          className="telegram-btn"
          style={{color:'#ffffff'}}
        >
          Join Now
        </a>
      </div>

      {/* Share */}
      <div className="share-box">
        <div>🔗 Share With Friends!</div>
        <button className="share-btn" onClick={handleShare}>
          Click Here To Share
        </button>
      </div>

      {/* Footer Links */}
      <div className="footer-links">
        <Link to="/about">About Us</Link>
        <Link to="/disclaimer">Disclaimer</Link>
        {/* <Link to="/contact">Contact Us</Link> */}
        {/* <Link to="/privacy-policy">Privacy Policy</Link> */}
        {/* <Link to="/terms">Terms & Conditions</Link> */}
      </div>

      {/* Copyright */}
      <div className="copyright">
        Copyright © 2024 AllYonoGames.org All Rights Reserved
      </div>

    </div>
  );
};

export default Footer;