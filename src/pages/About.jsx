import SEO from "../components/SEO";
import Header from "../components/Header";
import "./about.css";
import aboutus from "../assets/aboutus.jpg";

const About = () => {
  return (
    <>
      <SEO title="About All Yono Store - Gaming Platform" description="Learn about All Yono Store - your trusted platform for downloading the best Yono gaming apps with signup bonuses and instant withdrawals." pageUrl="https://allyonogamess.org/about" />
      <Header />

      <div className="about-page">

        {/* Banner */}
        <div className="about-banner-container">
          <img
            src={aboutus}
            alt="About Us"
            className="about-banner-image"
          />
        </div>

        {/* Title Bar */}
        <div className="about-title-container">
          <div className="about-title-bar">
            About All Yono Games
          </div>
        </div>

        {/* Content */}
        <div className="about-content-container">

          <h2>Welcome to Our Platform</h2>

          <p>
            Welcome to our platform, a comprehensive hub created to enhance
            digital experiences for everyone. At the heart of our mission lies
            the commitment to empower users with access to a wide range of
            applications, mirroring the global accessibility of popular app
            marketplaces while focusing especially on Indian users.
          </p>

          <h2>Our Vision</h2>

          <p>
            Our journey began with a simple yet powerful vision: to transform the
            way people discover and download apps. We recognize the rapidly
            evolving needs of the digital world and strive to meet them by
            offering a wide selection of applications across multiple categories.
          </p>

          <p>
            From productivity and utility tools to entertainment and lifestyle
            apps, our platform serves as a single destination where users can
            explore and access a diverse range of digital solutions.
          </p>

          <h2 className="about-highlight-heading">
            Community & Knowledge
          </h2>

          <p>
            Beyond simply providing applications, we aim to build a vibrant
            community where users can stay informed about the latest digital
            tools and innovations. Our goal is to create a user-friendly
            experience that caters to both tech-savvy individuals and beginners.
          </p>

          <h2 className="about-highlight-heading">
            Focus on Indian Applications
          </h2>

          <p>
            Our special focus on Indian apps sets us apart. We believe in the
            importance of supporting local solutions that cater to local needs.
            By highlighting apps relevant to Indian users, we aim to make digital
            services more accessible and relevant.
          </p>

          <p>
            Join us on our mission to bring the best digital innovations directly
            to your fingertips. Explore, discover, and stay ahead in the ever
            evolving world of applications with us.
          </p>

          {/* Footer */}
          <div className="about-footer">
            Copyright © Allyonogamess.org All Rights Reserved
          </div>

        </div>
      </div>
    </>
  );
};

export default About;