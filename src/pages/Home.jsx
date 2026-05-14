import SEO from "../components/SEO";
import Header from "../components/Header";
import "./home.css";
// import { apps } from "../data/apps";
import mainBanner from "../assets/mainimage.png";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import FeatureContent from "./FeatureContent";

// import AOS from "aos";
// import "aos/dist/aos.css";
import axios from "axios";
const API = "https://api.allyonogamess.org/api/apps";


const Home = () => {

  const [activeTab, setActiveTab] = useState("all");
  const [apps, setApps] = useState([]);
   const fetchApps=async()=>{
    const res=await axios.get(API);
    console.log(res,"res")
    setApps(res.data);
  }

  useEffect(()=>{
   fetchApps();
  },[]);

  // useEffect(() => {
  //   AOS.init({
  //     duration: 900,
  //     easing: "ease-in-out",
  //     once: true,
  //   });
  // }, []);

  const filteredApps =
    activeTab === "new"
      ? apps.filter((app) => app.isNew)
      : apps;

  return (
    <>
      <SEO
        title="Yono Games 2026 | Slots & Rummy Games ₹500 Bonus."
        description="Play Yono Games 2026 with rummy games and slots games. Get ₹500 bonus, smooth gameplay, fast access and enjoy top online earning gaming experience."
        pageUrl="https://allyonogamess.org"
      />

      <Header />

      <div className="home-container">

        {/* Banner */}
        <div className="home-banner">
          <h2 style={{textAlign: 'center'}}>Best Yono Games to Play Online</h2>
          <a href="https://t.me/allyonogamedwnlod"
            target="_blank"
            rel="noreferrer">
            <img src={mainBanner} alt="All Yono Store Banner" />
          </a>
          <h3 style={{textAlign: 'center'}}>Popular Yono Games List</h3>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <div
            className={`tab ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All Apps
          </div>

          <div
            className={`tab ${activeTab === "new" ? "active" : ""}`}
            onClick={() => setActiveTab("new")}
            // data-aos="fade-left"
          >
            New Apps
          </div>
        </div>

        {/* App List */}
        <div className="apps-container">
          {filteredApps.length > 0 ? (
          filteredApps.map((app, index) => (
            <div
              key={index}
              className="app-row"
            >

              <div className="app-left">
                <span className="app-number">{index + 1}.</span>

                <img src={app.icon} alt={app.name} className="app-icon" />

                <div className="app-info">
                  <h3>{app.name}</h3>
                  <p className="bonus">🎁 Bonus Upto {app.bonus}</p>
                  <p className="withdraw">🏦 Min Withdraw {app.withdraw}</p>
                </div>
              </div>

              <Link to={`/${app.slug}`}>
                <button className="download-btn">
                  Download
                </button>
              </Link>
            </div>
          ))
          ) : (
            <div className="no-apps">No apps found</div>
          )}
        </div>

      </div>
      
      <FeatureContent />
      
      <Footer />
    </>
  );
};

export default Home;