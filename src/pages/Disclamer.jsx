import SEO from "../components/SEO";
import Header from "../components/Header";
import "./disclaimer.css";
import disclaimerBanner from "../assets/disclamer.webp";

const Disclaimer = () => {
  return (
    <>
      <SEO title="Disclaimer - All Yono Store" description="Read the complete disclaimer for All Yono Store. Important information about gaming apps, financial risks, age restrictions, and user responsibilities." pageUrl="https://allyonogamess.org/disclaimer" />
      <Header />

      <div className="disclaimer-page">

        {/* Banner */}
        <div className="banner-container">
          <img
            src={disclaimerBanner}
            alt="Disclaimer"
            className="banner-image"
          />
        </div>

        {/* Title Bar */}
        <div className="title-container">
          <div className="title-bar">
            Comprehensive Disclaimer for AllYonoGames
          </div>
        </div>

        {/* Content */}
        <div className="content-container">

          <h2>Welcome to AllYonoGames</h2>

          <p>
            This extensive disclaimer applies to all users of the AllYonoGames
            website and the wide array of applications ("Apps") available on it.
            Our platform includes apps such as Poker, Rummy, Ludo, fantasy sports,
            investment apps, and trading apps. By accessing AllYonoGames you
            acknowledge and agree to the terms outlined in this disclaimer.
          </p>

          <h2>Understanding the Scope of Our Platform</h2>

          <p>
            AllYonoGames serves as a digital distribution platform for
            third-party applications. Our role is limited to providing access to
            these apps. We do not develop, modify, or control the content and
            functionality of these apps.
          </p>

          <h2 className="red-heading">
            User Responsibility and Financial Risk
          </h2>

          <p>
            <strong>Risk of Financial Activities:</strong> Apps involving financial
            transactions like betting games or investment platforms may carry
            risks including potential financial loss.
          </p>

          <p>
            <strong>Informed Decision-Making:</strong> Users should thoroughly
            research and understand each app before participating.
          </p>

          <p>
            <strong>No Endorsement:</strong> Our platform does not guarantee
            success of any financial strategies provided by these apps.
          </p>

          <h2 className="red-heading">
            Legal Age and Compliance
          </h2>

          <p>
            <strong>Age Restrictions:</strong> Many apps are designed for users
            aged 18+.
          </p>

          <p>
            <strong>Compliance with Local Laws:</strong> Users must ensure
            compliance with laws related to gambling and financial activities.
          </p>

          {/* Warning Box */}
          <div className="warning-box">
            <p className="warning-title">⚠ Important Notice</p>

            <p>
              AllYonoGames does not operate or control the apps listed on the
              platform. Some apps like Rummy may involve financial risk and
              should be used responsibly. Only for users aged 18+.
            </p>
          </div>

          {/* Footer */}
          <div className="disclaimer-footer">
            Copyright © Allyonogamess.org All Rights Reserved
          </div>

        </div>
      </div>
    </>
  );
};

export default Disclaimer;