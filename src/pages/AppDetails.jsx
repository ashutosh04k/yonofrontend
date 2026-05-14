import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./appDetail.css";
import Header from "../components/Header";
import Footer from "./Footer";
import SEO from "../components/SEO";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";

const API = "https://api.allyonogamess.org/api/apps";

const AppDetail = () => {

  
  const [apps, setApps] = useState([]);
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const slug = params.slug;

useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await axios.get(API);
      setApps(res.data);

      const found = res.data.find((a) => a.slug === slug);
      setApp(found);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [slug]);

  if (loading) return <div className="not-found">Loading...</div>;
  if (!app) return <div className="not-found">App not found...</div>;

  return (
    <>
      <Header />

      <div className="detail-container">

      <SEO
        title={app.metatitle || (app.name && app.name.trim()) + " Download APK 2026"}
        description={app.metadescription || (app.name && app.name.trim())}
        pageUrl={`https://allyonogamess.org/${app.slug}`}
        appName={app.name}
      />

        {/* MAIN CARD */}

        <div className="detail-card">

          <div className="app-top" style={{display:'flex', alignItems:'center', gap:'1rem'}}>

            <img
              src={app.icon}
              alt={app.name}
              className="app-icon"
              style={{width:'150px', height:'150px'}}
            />

            <div className="app-title">
              <h1> {app.name}</h1>
              <p className="app-sub">{app.name} APK</p>
            </div>

          </div>


          {/* STATS */}

          <div className="stats-row">

            <div className="stat">
              
              <span><FaStar /> {(4 + Math.random()).toFixed(1)}</span>
              <p>Ratings</p>
            </div>


            <div className="divider"></div>

            <div className="stat">
             
              <span> 🛒 Free</span>
              <p>Price</p>
            </div>

            <div className="divider"></div>

            <div className="stat">
              
              <span>⬇ {app.withdraw}</span>
              <p>{" "}Withdraw</p>
            </div>
            <div className="divider"></div>

            <div className="stat">
              
             <span>{" "}{app.bonus}</span>
              <p>Bonus</p>
            </div>

          </div>


          {/* DOWNLOAD */}

          <a
            href={`${app.downloadLink}`}
            target="_blank"
            rel="noreferrer"
          >
            <button className="download-main-btn">
              DOWNLOAD {app.name} APK
            </button>
          </a>


          {/* TELEGRAM */}

          <a
            href="https://t.me/allyonogamedwnlod"
            target="_blank"
            className="telegram-btn"
            style={{ color: '#ffffff' }}
          >
            ✈ Join Our Telegram Channel
          </a>

        </div>

        {/* ABOUT MAHA GAME SECTION - Only show for Maha Game */}
        {app.slug === 'maha-game' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Maha Game</h2>
              <div className="about-badge">Featured App</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Maha Game is an emerging online gaming platform that allows users to enjoy real money
                  gaming in a simple and convenient environment. It is designed for players who are interested in
                  yono games, yono apps, rummy games, and casino games.
                </p>
                <p>
                  The platform offers an engaging experience with popular options like rummy and casino games,
                  where players can use their skills and enjoy smooth gameplay. Maha Game focuses on
                  providing fair and enjoyable gaming for all users.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started easily with a ₹65 signup bonus</strong>, allowing them to explore the platform
                    without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹65 as a signup bonus and start playing without any initial investment</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Easy Withdrawal</h4>
                      <p>Minimum withdrawal amount is just ₹100 with a quick and simple process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security system to keep your funds and data safe</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Dedicated support team available anytime for assistance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Designed to provide a fair and transparent gaming experience</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Multiple Games</h4>
                      <p>Enjoy a variety of options including rummy games and casino games</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Maha Game is quick and simple. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Click on the Download APK button available on the homepage</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable Install from Unknown Sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Start playing and claim your ₹65 signup bonus</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    At Maha Game, user safety is taken seriously. The platform is built to keep your personal details
                    and transactions secure, so you can play without worrying about your data.
                  </p>
                  <p>
                    Payments are handled through trusted and secure methods, making deposits and withdrawals
                    smooth and reliable. The system is also designed to ensure fair gameplay, so every user gets
                    an equal and transparent experience.
                  </p>
                  <p>
                    With regular updates and improvements, Maha Game continues to provide a safe and stable
                    environment where users can enjoy their games with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT IND CLUB GAME SECTION - Only show for IND Club Game */}
        {app.slug === 'ind-club' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About IND Club Game</h2>
              <div className="about-badge">Popular App</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  IND Club Game is an online gaming platform that offers users a smooth and engaging real
                  money gaming experience. It is designed for players who are interested in yono games, yono
                  apps, rummy games, and casino games.
                </p>
                <p>
                  The platform provides easy navigation and a beginner-friendly interface, making it simple for
                  new users to get started. With popular options like rummy games and casino games, players
                  can enjoy skill-based gameplay and a consistent gaming experience.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can also take advantage of the ₹50 signup bonus</strong>, allowing them to explore the
                    platform and start playing without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹50 as a signup bonus and start playing instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Easy Withdrawal</h4>
                      <p>Minimum withdrawal amount is just ₹100 with a simple process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Safe and reliable system to protect user data and payments</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Support team available anytime for assistance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Designed to provide a balanced and transparent gaming experience</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Multiple Games</h4>
                      <p>Enjoy a variety of options including rummy games and casino games</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    At IND Club Game, user safety and privacy are given high importance. The platform is built to
                    protect personal information and ensure secure transactions at every step.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and dependable. The system also focuses on fair gameplay, so every user gets an equal and
                    unbiased experience.
                  </p>
                  <p>
                    With regular updates and system improvements, IND Club Game provides a safe and stable
                    environment where users can play with confidence.
                  </p>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with IND Club Game is quick and easy. Just follow these simple steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Click on the Download APK button available on the homepage</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Go to your device settings and enable Install from Unknown Sources</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Complete OTP verification to activate your account</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing and claim your ₹50 signup bonus</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SPIN 101 SECTION - Only show for Spin 101 */}
        {app.slug === 'spin-101' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Spin 101</h2>
              <div className="about-badge">Gaming Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Spin 101 is an online gaming platform built for players who enjoy a mix of excitement, strategy,
                  and smooth gameplay. If you're someone who likes exploring yono games, using modern yono
                  apps, or playing classic rummy games and engaging slots games, this platform brings
                  everything together in one place.
                </p>
                <p>
                  What makes Spin 101 stand out is how easy it feels right from the start. The layout is clean, the
                  navigation is simple, and you don't need to spend time figuring things out. Whether you're just
                  trying it out for fun or you enjoy competitive, skill-based play, the experience feels natural and
                  well-balanced.
                </p>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Easy to Use Experience</h4>
                      <p>Everything is designed to be easy to use, so you can quickly jump into your favorite yono games without any confusion</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Smooth Withdrawals</h4>
                      <p>The withdrawal process is straightforward, making it easy for players to access their funds without unnecessary delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Safe & Reliable Platform</h4>
                      <p>Spin 101 uses strong security systems to protect your personal details and transactions, so you can focus on playing</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>If you ever get stuck or have a question, the support team is available anytime to help you out</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>The platform keeps things transparent and balanced, whether you're playing rummy games or trying your luck with slots games</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Variety That Keeps It Interesting</h4>
                      <p>From skill-based rummy games to fast-paced slots games and other yono apps, there's always something new to explore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Spin 101 doesn't take much time. Just follow these simple steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Go to the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Allow installation from unknown sources in your phone settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and start exploring different yono games and features</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Spin 101 is designed with user safety in mind. Your personal information and transactions are
                    protected through secure systems, so you don't have to worry while playing.
                  </p>
                  <p>
                    Payments are handled through reliable channels, and the platform ensures that every
                    game—whether it's rummy games, slots games, or other yono apps—runs in a fair and
                    transparent way.
                  </p>
                  <p>
                    With regular updates and improvements, Spin 101 continues to provide a stable and trustworthy
                    space where players can enjoy gaming without distractions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT MBM BET SECTION - Only show for MBM Bet */}
        {app.slug === 'mbm-bet' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About MBM Bet</h2>
              <div className="about-badge">Premium Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  MBM Bet is an online gaming platform designed for players who enjoy a mix of entertainment,
                  strategy, and seamless gameplay. If you're someone who likes exploring yono games, using
                  modern yono apps, or spending time on engaging rummy games and exciting slots games,
                  MBM Bet brings all of these experiences together in one convenient place.
                </p>
                <p>
                  What makes MBM Bet appealing is how naturally everything flows from the moment you start.
                  The interface feels clean, the navigation is straightforward, and you don't have to spend time
                  figuring things out. Whether you're playing casually to relax or looking for a more skill-based
                  experience, the platform offers a smooth and balanced environment that keeps you engaged.
                </p>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Easy-to-Use Experience</h4>
                      <p>The platform is built with simplicity in mind, making it easy to explore different yono games and jump straight into the action without confusion</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Smooth Withdrawals</h4>
                      <p>MBM Bet ensures a hassle-free withdrawal process, so players can access their funds quickly and without complications</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Safe & Reliable Platform</h4>
                      <p>Strong security systems are in place to protect your personal data and transactions, allowing you to play with confidence</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>If you ever need help, a responsive support team is available at all times to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>The platform maintains transparency across all games, whether you're playing rummy games or enjoying fast-paced slots games</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Wide Game Variety</h4>
                      <p>From skill-based rummy games to entertaining slots games and other yono apps, MBM Bet offers enough variety to keep things fresh and interesting</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with MBM Bet is simple and quick. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and start exploring different yono games and features</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    MBM Bet is built with a strong focus on user safety. Your personal information and financial
                    transactions are protected through secure systems, so you can enjoy the platform without
                    concerns.
                  </p>
                  <p>
                    All payments are processed through trusted channels, ensuring reliability at every step. At the
                    same time, the platform is designed to maintain fairness across all rummy games, slots
                    games, and other yono apps, giving every player an equal and transparent experience.
                  </p>
                  <p>
                    With ongoing updates and improvements, MBM Bet continues to offer a stable and dependable
                    gaming environment where users can play with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO SPIN SECTION - Only show for Jaiho Spin */}
        {app.slug === 'jaiho-spin' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho Spin</h2>
              <div className="about-badge">Featured App</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho Spin is an engaging online gaming platform created for players who enjoy a blend of fun,
                  strategy, and smooth gameplay. If you're into yono games, exploring different yono apps, or
                  playing skill-based rummy games and fast-paced slots games, this platform brings everything
                  together in a simple and accessible way.
                </p>
                <p>
                  From the moment you open Jaiho Spin, the experience feels effortless. The layout is clean, the
                  controls are easy to understand, and you can start playing without wasting time figuring things out.
                  Whether you're just playing to unwind or looking to test your skills, the platform offers a
                  comfortable and enjoyable environment.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users also get a ₹150 signup bonus</strong>, giving them a great start and a chance to explore
                    the platform right away.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Simple & Smooth Experience</h4>
                      <p>Jaiho Spin is designed to be user-friendly, so you can easily browse and start playing your favorite yono games without any hassle</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>The withdrawal system is straightforward, making it easy for players to access their winnings without delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure & Trusted Platform</h4>
                      <p>Your data and transactions are protected with reliable security measures, allowing you to play with peace of mind</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>A dedicated support team is available anytime to help with any questions or issues you may face</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Whether you're playing rummy games or enjoying slots games, the platform ensures a fair and balanced experience for every player</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Variety of Games</h4>
                      <p>From classic rummy games to exciting slots games and other popular yono apps, there's always something new to try and enjoy</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho Spin is quick and easy. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in, claim your ₹150 signup bonus, and start exploring different yono games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho Spin takes user safety seriously. The platform is built with secure systems to keep your
                    personal information and financial transactions protected at all times.
                  </p>
                  <p>
                    All payments are handled through trusted channels, ensuring a smooth and reliable experience.
                    At the same time, the platform maintains fairness across all yono games, including rummy
                    games and slots games, so every player gets an equal chance.
                  </p>
                  <p>
                    With regular updates and improvements, Jaiho Spin continues to provide a stable and
                    trustworthy space where players can enjoy their gaming experience without worries.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SPIN CRUSH SECTION - Only show for Spin Crush */}
        {app.slug === 'spin-crush' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Spin Crush</h2>
              <div className="about-badge">Popular Choice</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Spin Crush is an online gaming platform built for players who enjoy a mix of fun, quick
                  gameplay, and skill-based challenges. If you like exploring yono games, trying out different
                  yono apps, or playing classic rummy games along with exciting slots games, Spin Crush
                  brings all these experiences together in one place.
                </p>
                <p>
                  Right from the start, the platform feels easy to use. The design is clean, navigation is smooth,
                  and everything is placed in a way that makes sense—even if you're new. Whether you're
                  playing casually to pass time or looking for a more engaging experience, Spin Crush keeps
                  things simple yet enjoyable.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users also get a ₹39 signup bonus</strong>, giving them a chance to explore the platform and get
                    started without any pressure.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>User-Friendly Interface</h4>
                      <p>Spin Crush is designed to keep things simple, so you can quickly access your favorite yono games without any confusion</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>The platform offers a smooth withdrawal process, allowing players to access their funds easily and without delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure & Reliable System</h4>
                      <p>Your personal information and transactions are protected through strong security measures, ensuring a safe experience</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>If you ever need assistance, the support team is always available to help you anytime</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Whether you're playing rummy games or enjoying slots games, Spin Crush ensures a transparent and balanced gaming environment</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Variety of Options</h4>
                      <p>From skill-based rummy games to fast-paced slots games and other popular yono apps, there's always something new to explore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Spin Crush is quick and easy. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in, claim your ₹39 signup bonus, and start exploring different yono games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Spin Crush focuses on providing a secure and reliable gaming environment. Your personal data
                    and financial transactions are protected through advanced systems, so you can play without any
                    worries.
                  </p>
                  <p>
                    All payments are processed through trusted methods, ensuring smooth and safe transactions.
                    At the same time, the platform maintains fairness across all yono games, including rummy
                    games and slots games, so every player gets an equal opportunity.
                  </p>
                  <p>
                    With regular updates and improvements, Spin Crush continues to offer a stable and trustworthy
                    platform where users can enjoy gaming with confidence.
                  </p>
                  <p>
                    If you're looking for a platform that's simple, engaging, and offers a variety of yono games,
                    Spin Crush is definitely worth checking out.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO SLOTS SECTION - Only show for Jaiho Slots */}
        {app.slug === 'jaiho-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho Slots</h2>
              <div className="about-badge">Gaming Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho Slots is an online gaming platform designed for players who enjoy quick, entertaining
                  gameplay along with a touch of strategy. If you're someone who likes exploring yono games,
                  trying different yono apps, or spending time on rummy games and engaging slots games, this
                  platform brings everything together in a simple and accessible way.
                </p>
                <p>
                  What makes Jaiho Slots stand out is how effortless the experience feels. The interface is clean,
                  the controls are easy to understand, and you can jump straight into the action without any
                  confusion. Whether you're playing for relaxation or looking for something more engaging, the
                  platform keeps things smooth and enjoyable.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users also get a ₹29 signup bonus</strong>, giving them an easy start to explore the platform and
                    its features.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Easy-to-Use Platform</h4>
                      <p>Jaiho Slots is designed to be simple and intuitive, so you can quickly access your favorite yono games without any hassle</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>The withdrawal process is straightforward, allowing players to access their funds easily and without unnecessary delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure & Reliable System</h4>
                      <p>Strong security measures are in place to keep your personal information and transactions safe at all times</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>A responsive support team is always available to assist you whenever needed</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>The platform ensures a transparent and balanced experience across all rummy games and slots games, so every player gets a fair chance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Variety of Games</h4>
                      <p>From classic rummy games to exciting slots games and other popular yono apps, there's always something new to explore and enjoy</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho Slots is quick and simple. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in, claim your ₹29 signup bonus, and start exploring different yono games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho Slots places strong emphasis on user safety. Your personal data and financial
                    transactions are protected through secure systems, allowing you to play without concerns.
                  </p>
                  <p>
                    All payments are processed through trusted channels, ensuring reliability and smooth
                    transactions. At the same time, the platform maintains fairness across all yono games,
                    including rummy games and slots games, so every user gets an equal opportunity.
                  </p>
                  <p>
                    With regular updates and ongoing improvements, Jaiho Slots continues to provide a stable and
                    trustworthy environment where players can enjoy their gaming experience with confidence.
                  </p>
                  <p>
                    If you're looking for a platform that's easy to use, offers variety, and delivers a smooth gaming
                    experience, Jaiho Slots is a great option to explore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO WIN SECTION - Only show for Jaiho Win */}
        {app.slug === 'jaiho-win' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho Win</h2>
              <div className="about-badge">Premium Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho Win is a dynamic online gaming platform created for players who enjoy a mix of quick
                  entertainment and skill-driven gameplay. If you regularly explore yono games, use different
                  yono apps, or like playing rummy games along with engaging slots games, Jaiho Win brings
                  all these options together in one smooth and accessible platform.
                </p>
                <p>
                  What makes Jaiho Win appealing is how naturally everything works. The interface feels clean,
                  the navigation is straightforward, and you can jump into your preferred games without any
                  unnecessary steps. Whether you're playing to relax or looking for a more focused gaming
                  experience, the platform keeps things simple yet engaging.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹35 signup bonus</strong>, making it easier to explore the platform
                    and understand how everything works from the beginning.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Smooth & Easy Navigation</h4>
                      <p>Jaiho Win is designed to give users a hassle-free experience, so you can quickly access your favorite yono games and start playing without confusion</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast & Simple Withdrawals</h4>
                      <p>The withdrawal system is built to be quick and convenient, helping players access their funds without delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Gaming Environment</h4>
                      <p>With strong security measures in place, your personal details and transactions remain protected while you enjoy the platform</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Assistance</h4>
                      <p>A dedicated support team is available anytime to help resolve issues or answer queries</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Whether it's rummy games or slots games, Jaiho Win ensures a balanced and fair gaming environment for every player</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Wide Range of Options</h4>
                      <p>From skill-based rummy games to entertaining slots games and other trending yono apps, there's always something engaging to explore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho Win is simple and quick. Follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in, claim your ₹35 signup bonus, and start exploring different yono games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho Win focuses strongly on providing a secure and reliable platform for its users. Your personal information and financial
                    transactions are protected through advanced security systems, allowing you to play with confidence.
                  </p>
                  <p>
                    All payment processes are handled through trusted methods, ensuring smooth deposits and
                    withdrawals. At the same time, the platform maintains fairness across all yono games, including
                    rummy games and slots games, so every player gets an equal opportunity.
                  </p>
                  <p>
                    With regular updates and system improvements, Jaiho Win continues to offer a stable and
                    trustworthy gaming environment where users can enjoy a seamless experience.
                  </p>
                  <p>
                    If you're looking for a platform that combines ease of use, diverse yono games, and a secure
                    gaming experience, Jaiho Win is definitely worth exploring.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT YONO 777 SECTION - Only show for Yono 777 */}
        {app.slug === 'yono-777' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Yono 777</h2>
              <div className="about-badge">Classic Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Yono 777 is an online gaming platform built for players who enjoy fast, engaging gameplay with
                  a mix of strategy and entertainment. If you like exploring yono games, trying out different yono
                  apps, or playing classic rummy games along with exciting slots games, Yono 777 brings
                  everything together in one convenient place.
                </p>
                <p>
                  The platform is designed to feel smooth right from the start. Its clean interface and simple
                  navigation make it easy to jump into games without any confusion. Whether you're playing
                  casually or looking for a more focused gaming experience, Yono 777 keeps things easy,
                  responsive, and enjoyable.
                </p>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Easy & Intuitive Design</h4>
                      <p>Yono 777 offers a user-friendly layout that lets you quickly access your favorite yono games without wasting time</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>The platform ensures a straightforward withdrawal process, helping players access their funds without unnecessary delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure & Trusted Platform</h4>
                      <p>Advanced security systems are in place to keep your personal details and transactions safe at all times</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>A responsive support team is available anytime to assist you with any queries or issues</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Balanced Gameplay</h4>
                      <p>Whether you're enjoying rummy games or spinning through slots games, Yono 777 maintains a transparent and fair gaming environment</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Wide Game Selection</h4>
                      <p>From skill-based rummy games to entertaining slots games and other popular yono apps, there's always something new to explore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Yono 777 is quick and simple. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and start exploring different yono games and features</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Yono 777 is designed with a strong focus on user safety. Your personal information and financial
                    transactions are protected through secure systems, so you can play without concerns.
                  </p>
                  <p>
                    All payments are processed through trusted channels, ensuring reliability and smooth
                    transactions. At the same time, the platform maintains fairness across all yono games,
                    including rummy games and slots games, giving every player an equal opportunity.
                  </p>
                  <p>
                    With regular updates and continuous improvements, Yono 777 provides a stable and
                    dependable environment where users can enjoy gaming with confidence.
                  </p>
                  <p>
                    If you're looking for a platform that offers smooth performance, a variety of yono games, and a
                    secure gaming experience, Yono 777 is a solid option to explore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT IND SLOTS SECTION - Only show for IND Slots */}
        {app.slug === 'ind-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About IND Slots</h2>
              <div className="about-badge">Gaming Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  IND Slots is an online gaming platform designed for players who enjoy a mix of quick
                  entertainment and skill-based gameplay. If you like exploring yono games, using modern yono
                  apps, or spending time on classic rummy games and engaging slots game experiences, IND
                  Slots brings everything together in one easy-to-use space.
                </p>
                <p>
                  From the moment you start, the platform feels smooth and straightforward. The layout is clean,
                  navigation is simple, and you can jump into your favorite games without wasting time. Whether
                  you're playing casually or looking for something more engaging, IND Slots keeps the experience
                  balanced and enjoyable.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can also get started with a ₹45 signup bonus</strong>, making it easier to explore the
                    platform and try out different games right away.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Simple & User-Friendly Interface</h4>
                      <p>IND Slots is designed to be easy to navigate, so you can quickly access your preferred yono games without any confusion</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>The withdrawal process is smooth and reliable, allowing players to access their funds without delays</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure & Reliable Platform</h4>
                      <p>Strong security systems help protect your personal information and transactions at all times</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>A dedicated support team is available anytime to assist you with queries or issues</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Whether you're playing rummy games or enjoying a slots game, the platform ensures a fair and balanced experience for every user</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Wide Game Variety</h4>
                      <p>From skill-based rummy games to entertaining slots game options and other popular yono apps, there's always something new to explore</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with IND Slots is quick and simple. Just follow these steps:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on the Download APK option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable installation from unknown sources in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in, claim your ₹45 signup bonus, and start exploring different yono games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    IND Slots focuses on providing a secure and trustworthy environment for its users. Your personal details and financial
                    transactions are protected through advanced security systems, so you can play with confidence.
                  </p>
                  <p>
                    All payments are handled through reliable channels, ensuring smooth and safe transactions. At the
                    same time, the platform maintains fairness across all yono games, including rummy
                    games and slots game options, so every player gets an equal opportunity.
                  </p>
                  <p>
                    With regular updates and ongoing improvements, IND Slots continues to offer a stable platform
                    where users can enjoy gaming without worries.
                  </p>
                  <p>
                    If you're looking for a platform that's easy to use, offers a variety of yono games, and delivers a
                    smooth gaming experience, IND Slots is definitely worth trying.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SPIN GOLD SECTION - Only show for Spin Gold */}
        {app.slug === 'spin-gold' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Spin Gold</h2>
              <div className="about-badge">Premium Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Spin Gold is a fast-growing online gaming platform designed for players who enjoy yono
                  games, yono apps, rummy games, and slots games. It offers a smooth and user-friendly
                  experience where players can explore multiple game formats and enjoy real money gaming in
                  one place.
                </p>
                <p>
                  Whether you are a beginner or an experienced player, Spin Gold provides a simple way to get
                  started in the world of gaming and online earning. The platform focuses on easy navigation,
                  engaging gameplay, and a seamless user experience.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin their journey with a ₹149 signup bonus</strong>, making it easier to explore the
                    platform without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹149 as a signup bonus and start playing yono games instantly without investing your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Easily withdraw your earnings with a minimum limit of ₹100</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your funds and personal data are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Customer support is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>A transparent system ensures equal and fair gaming opportunities</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Play a variety of rummy games, slots games, and other engaging formats within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a simple and accessible way of online earning through skill-based and entertainment-driven games</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Spin Gold is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Click on the "Download APK" button on the official website</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹149 welcome bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, rummy games, or slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Spin Gold prioritizes user safety and ensures a secure gaming environment. The platform uses
                    advanced systems to protect personal information and financial transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency across
                    all yono apps and game categories.
                  </p>
                  <p>
                    With regular updates and system improvements, Spin Gold continues to offer a stable and
                    secure platform where users can enjoy gaming and explore online earning opportunities with
                    confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT HI RUMMY SECTION - Only show for Hi Rummy */}
        {app.slug === 'hi-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Hi Rummy</h2>
              <div className="about-badge">Rummy Specialist</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Hi Rummy is an engaging online gaming platform built for players who enjoy yono games,
                  yono apps, and especially rummy games. It provides a simple and smooth interface where
                  users can play skill-based games and explore real money gaming in a convenient way.
                </p>
                <p>
                  The platform is suitable for both beginners and experienced players who want to enjoy card
                  games while also exploring online earning opportunities. With easy navigation and responsive
                  gameplay, Hi Rummy delivers a consistent and enjoyable gaming experience.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started quickly with a ₹15 signup bonus</strong>, making it easy to try the platform
                    without any upfront investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹15 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your winnings easily with a low minimum limit of ₹100</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your data and funds are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to resolve your queries</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent gaming system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🃏</div>
                    <div className="feature-content">
                      <h4>Focused on Rummy</h4>
                      <p>Enjoy high-quality rummy games along with other options in yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Hi Rummy is simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹15 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, especially rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Hi Rummy is designed to provide a safe and secure environment for its users. The platform
                    uses reliable systems to protect personal data and ensure secure financial transactions.
                  </p>
                  <p>
                    Payments are handled through trusted methods, allowing smooth deposits and withdrawals.
                    The gameplay is monitored regularly to maintain fairness and transparency across all yono
                    apps and game formats.
                  </p>
                  <p>
                    With continuous updates and improvements, Hi Rummy ensures a stable platform where users
                    can enjoy gaming and explore online earning options with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT OK RUMMY SECTION - Only show for Ok Rummy */}
        {app.slug === 'ok-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Ok Rummy</h2>
              <div className="about-badge">User Friendly</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Ok Rummy is a user-friendly online gaming platform designed for players who enjoy yono
                  games, yono apps, and skill-based rummy games. It provides a smooth and responsive
                  interface where users can easily explore different game formats and experience real money
                  gaming without any hassle.
                </p>
                <p>
                  Whether you're just starting out or already familiar with online gaming, Ok Rummy offers a
                  simple way to get involved and improve your skills. The platform focuses on fast gameplay, easy
                  navigation, and a reliable experience for users looking for both entertainment and online
                  earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹19 signup bonus</strong>, making it easy to explore the platform
                    without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹19 as a signup bonus and start playing yono games instantly without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a low minimum withdrawal limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced systems ensure your funds and personal data stay protected</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is always available to help you anytime</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent gaming system designed to give equal chances to all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Play exciting rummy games, slots games, and other engaging formats within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple and accessible way to explore online earning through skill-based games</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Ok Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹19 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Ok Rummy focuses on providing a safe and secure environment for its users. The platform uses
                    advanced systems to protect personal information and ensure secure financial transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency across
                    all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Ok Rummy provides a stable platform where users
                    can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SHARE SLOTS SECTION - Only show for Share Slots */}
        {app.slug === 'share-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Share Slots</h2>
              <div className="about-badge">Gaming Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Share Slots is an engaging online gaming platform designed for users who enjoy yono games,
                  yono apps, slots games, and rummy games. It offers a smooth and easy-to-use interface
                  where players can explore multiple gaming options and experience real money gameplay
                  without complications.
                </p>
                <p>
                  The platform is suitable for both beginners and experienced users who are looking for a reliable
                  and entertaining way to enjoy gaming while exploring online earning opportunities. With fast
                  performance and simple navigation, Share Slots ensures a seamless gaming experience for all
                  users.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹25 signup bonus</strong>, allowing them to explore the platform
                    without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹25 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a low minimum withdrawal limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your funds and personal information are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of slots games, rummy games, and other options available in yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based and entertainment-driven games</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Share Slots is simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹25 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots games and rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Share Slots prioritizes user safety and ensures a secure gaming environment. The platform uses
                    advanced systems to protect personal data and financial transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency across
                    all yono apps and game formats.
                  </p>
                  <p>
                    With continuous updates and improvements, Share Slots provides a stable and secure platform
                    where users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SAGA SLOTS SECTION - Only show for Saga Slots */}
        {app.slug === 'saga-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Saga Slots</h2>
              <div className="about-badge">Exciting Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Saga Slots is an exciting online gaming platform built for players who enjoy yono games, yono
                  apps, slots games, and rummy games. It offers a smooth and visually engaging interface
                  where users can explore different types of games and enjoy real money gaming without any
                  complications.
                </p>
                <p>
                  Whether you are just starting out or already experienced in online gaming, Saga Slots provides
                  a simple and reliable way to play and improve your skills. The platform is designed for fast
                  performance and easy navigation, making it a great option for users looking to combine
                  entertainment with online earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin their journey with a ₹149 signup bonus</strong>, allowing them to try the platform
                    without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹149 as a signup bonus and start playing yono games without investing your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Easily withdraw your earnings with a low minimum withdrawal limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security systems keep your funds and personal information safe</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Dedicated support team is available anytime for assistance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent gaming system ensures equal chances for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a wide range of slots games, rummy games, and other engaging options in yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A convenient way to explore online earning through skill-based and entertaining gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Saga Slots is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹149 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots games and rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Saga Slots is designed with a strong focus on user safety and secure gameplay. The platform uses
                    advanced systems to protect personal information and ensure safe financial transactions.
                  </p>
                  <p>
                    All payments are handled through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency across
                    all yono apps and game formats.
                  </p>
                  <p>
                    With regular updates and system improvements, Saga Slots continues to provide a stable and
                    secure environment where users can enjoy gaming and explore online earning opportunities
                    with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JOY RUMMY SECTION - Only show for Joy Rummy */}
        {app.slug === 'joy-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Joy Rummy</h2>
              <div className="about-badge">Modern Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Joy Rummy is a modern online gaming platform created for players who enjoy yono games,
                  yono apps, and skill-based rummy games, along with exciting slots games. The app is
                  designed with a clean and easy-to-use interface, making it simple for users to explore different
                  games without any confusion.
                </p>
                <p>
                  Whether you are new to online gaming or already have experience, Joy Rummy offers a
                  balanced mix of entertainment and skill-based gameplay. It's a good option for users who want
                  to enjoy gaming in their free time while also exploring online earning opportunities in a practical
                  way.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>To make things even better, new users receive a ₹199 signup bonus</strong>, so you can get started and
                    try the platform without putting in your own money.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹199 as a signup bonus and start playing yono games without any initial investment</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Easily withdraw your winnings with a simple and low minimum limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your personal information and funds are protected with strong security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to help you with any issue</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Games are designed to ensure transparency and equal chances for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Play a variety of rummy games and slots games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based and engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Joy Rummy is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹199 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Joy Rummy focuses on creating a safe and reliable gaming environment for its users. The
                    platform uses secure systems to protect your personal details and ensure smooth financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are handled through trusted payment methods, making the
                    process simple and dependable. The games are regularly monitored to maintain fairness across
                    all yono apps and categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Joy Rummy provides a stable platform where
                    users can enjoy gaming without worries and explore online earning opportunities with
                    confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT INR RUMMY SECTION - Only show for INR Rummy */}
        {app.slug === 'inr-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About INR Rummy</h2>
              <div className="about-badge">Well Designed</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  INR Rummy is a well-designed online gaming platform created for users who enjoy yono
                  games, yono apps, and skill-based rummy games, along with engaging slots games. The
                  platform offers a clean and responsive interface, making it easy for players to navigate and start
                  playing without any confusion.
                </p>
                <p>
                  It is suitable for both beginners and experienced players who are looking for a smooth gaming
                  experience combined with real money gameplay. INR Rummy focuses on providing fast
                  performance and a hassle-free environment where users can enjoy games and explore online
                  earning opportunities at their own pace.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹199 signup bonus</strong>, allowing them to try the platform and
                    understand gameplay without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹199 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a simple and low minimum withdrawal limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security systems ensure your funds and personal data remain protected</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to provide equal opportunities to all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a wide range of rummy games and slots games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based and entertaining gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with INR Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹199 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    INR Rummy is designed with a strong focus on user safety and secure gameplay. The platform
                    uses reliable systems to protect personal information and ensure safe financial
                    transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and dependable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game formats.
                  </p>
                  <p>
                    With regular updates and improvements, INR Rummy provides a stable environment where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT GAME RUMMY SECTION - Only show for Game Rummy */}
        {app.slug === 'game-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Game Rummy</h2>
              <div className="about-badge">Simple & Engaging</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Game Rummy is a simple and engaging online gaming platform designed for users who enjoy
                  yono games, yono apps, and skill-based rummy games, along with exciting slots games.
                  The platform offers a clean and easy-to-navigate interface, making it convenient for both new
                  and experienced players to get started without any confusion.
                </p>
                <p>
                  It focuses on delivering smooth gameplay and a reliable experience where users can enjoy real
                  money gaming in a hassle-free way. Whether you're playing for fun or exploring online earning
                  opportunities, Game Rummy provides a balanced environment for both.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin their journey with a ₹59 signup bonus</strong>, giving them a chance to explore the
                    platform without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹59 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a simple and low minimum limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security systems ensure your funds and personal information stay protected</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to give equal chances to all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of rummy games and slots games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based and engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Game Rummy is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹59 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Game Rummy focuses on providing a safe and secure environment for its users. The platform
                    uses advanced systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are handled through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Game Rummy provides a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT GOGO RUMMY SECTION - Only show for Gogo Rummy */}
        {app.slug === 'gogo-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Gogo Rummy</h2>
              <div className="about-badge">User Friendly</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Gogo Rummy is a smooth and user-friendly online gaming platform built for players who enjoy
                  yono games, yono apps, and skill-based rummy games, along with entertaining slots games.
                  The platform is designed with a clean interface that makes it easy for users to explore different
                  games and start playing without any confusion.
                </p>
                <p>
                  Whether you are a beginner or someone with experience in online gaming, Gogo Rummy offers
                  a simple and engaging environment to enjoy real money gameplay. It's a great option for users
                  who want both entertainment and a chance to explore online earning opportunities through
                  skill-based games.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹149 signup bonus</strong>, making it easy to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹149 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Easily withdraw your earnings with a simple and low minimum limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your funds and personal information are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to help you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to ensure equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a wide range of rummy games and slots games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a simple and accessible way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Gogo Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹149 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Gogo Rummy is designed to provide a safe and secure gaming environment for its users. The
                    platform uses reliable systems to protect personal data and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and dependable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game formats.
                  </p>
                  <p>
                    With regular updates and improvements, Gogo Rummy continues to offer a stable platform
                    where users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO RUMMY SECTION - Only show for Jaiho Rummy */}
        {app.slug === 'jaiho-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho Rummy</h2>
              <div className="about-badge">Modern Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho Rummy is a modern online gaming platform designed for players who enjoy yono games,
                  yono apps, and skill-based rummy games, along with engaging slots games. The platform
                  offers a clean and easy-to-use interface, allowing users to quickly explore different games and
                  start playing without any complications.
                </p>
                <p>
                  It is suitable for both beginners and experienced players who want a smooth gaming experience
                  with real money gameplay. Jaiho Rummy focuses on providing fast performance and a
                  user-friendly environment where players can enjoy gaming while exploring online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹199 signup bonus</strong>, making it easier to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹199 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a simple and low minimum withdrawal limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security systems keep your funds and personal information safe</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to ensure equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a wide range of rummy games and slots games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a simple and accessible way of online earning through skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹199 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho Rummy focuses on providing a safe and secure environment for its users. The platform
                    uses advanced systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Jaiho Rummy offers a stable platform where users
                    can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT HINDI 777 SECTION - Only show for Hindi 777 */}
        {app.slug === 'hindi-777' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Hindi 777</h2>
              <div className="about-badge">Engaging Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Hindi 777 is an engaging online gaming platform designed for players who enjoy yono games,
                  yono apps, and a mix of slots games and rummy games. The platform offers a clean and
                  easy-to-use interface, making it simple for users to explore different games and start playing
                  without any confusion.
                </p>
                <p>
                  It is suitable for both beginners and experienced players who want a smooth gaming experience
                  with real money gameplay. Hindi 777 focuses on providing fast performance and a user-friendly
                  environment where players can enjoy games while also exploring online earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹89 signup bonus</strong>, giving them a chance to explore the
                    platform without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹89 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily with a simple and low minimum limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced systems ensure your funds and personal information remain safe</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent gaming system designed to provide equal chances to all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of slots games and rummy games available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple and accessible way to explore online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Hindi 777 is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹89 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots games and rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Hindi 777 focuses on providing a safe and secure gaming environment for its users. The
                    platform uses advanced systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game formats.
                  </p>
                  <p>
                    With continuous updates and improvements, Hindi 777 offers a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT LOVE RUMMY SECTION - Only show for Love Rummy */}
        {app.slug === 'love-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Love Rummy</h2>
              <div className="about-badge">Feature Rich</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Love Rummy is a feature-rich online gaming platform designed for players who enjoy yono
                  games, yono apps, and skill-based rummy games, along with engaging slots game options.
                  The platform offers a clean, intuitive interface that makes it easy to explore different game
                  formats and start playing without any confusion.
                </p>
                <p>
                  Whether you're new to online gaming or already experienced, Love Rummy provides a smooth
                  and reliable experience. It combines fast performance with easy navigation, making it a good
                  choice for users who want both entertainment and a chance to explore online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹999 signup bonus</strong>, giving them flexibility to try multiple
                    games and understand the platform without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹999 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your winnings easily with a simple and user-friendly process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Advanced security systems help keep your funds and personal data safe</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of rummy games and slots game formats available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>A simple way to explore online earning through skill-based and engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Love Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK" button</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹999 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Love Rummy focuses on providing a safe and secure gaming environment for its users. The
                    platform uses reliable systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are handled through trusted payment methods, making the
                    process smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Love Rummy provides a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT RUMBLE RUMMY SECTION - Only show for Rumble Rummy */}
        {app.slug === 'rumble-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Rumble Rummy</h2>
              <div className="about-badge">Engaging Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Rumble Rummy is an engaging online gaming platform built for players who enjoy yono games,
                  yono apps, and skill-based rummy games, along with entertaining slots game options. The
                  platform offers a smooth and easy-to-use interface, making it simple for users to explore
                  different games and start playing without any hassle.
                </p>
                <p>
                  Whether you're just getting started or already experienced in online gaming, Rumble Rummy
                  provides a balanced experience with fast performance and simple navigation. It's a great option
                  for users who want to enjoy gaming while also exploring online earning opportunities in a
                  practical way.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin with a ₹199 signup bonus</strong>, allowing them to explore the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹199 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your winnings easily with a simple and smooth process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Transactions</h4>
                      <p>Your personal data and funds are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to help you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to ensure equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a wide range of rummy games and slots game formats available within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a simple way of online earning through skill-based and engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Rumble Rummy is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK" button</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and install the app</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹199 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Rumble Rummy focuses on providing a safe and secure gaming environment for its users. The
                    platform uses reliable systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are processed through trusted methods, making deposits and withdrawals smooth
                    and dependable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Rumble Rummy offers a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT 777 GAME SECTION - Only show for 777 Game */}
        {app.slug === '777-game' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About 777 Game</h2>
              <div className="about-badge">Interactive Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  777 Game is an interactive online gaming platform created for users who enjoy yono games,
                  yono apps, and popular options like rummy games and slots game formats. The platform is
                  designed to be simple, fast, and easy to navigate, so players can quickly jump into their favorite
                  games without any complicated setup.
                </p>
                <p>
                  It caters to both new users and experienced players by offering a smooth gaming experience
                  along with responsive performance. Whether you're playing for entertainment or looking into
                  online earning opportunities, 777 Game provides a convenient space to explore both.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can start their journey with a ₹149 signup bonus</strong>, giving them a chance to try
                    different games without using their own money.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Signup Bonus</h4>
                      <p>Receive ₹149 as a welcome bonus and begin playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>Enjoy a quick and straightforward withdrawal process with a low minimum limit</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Safe & Secure Platform</h4>
                      <p>Your transactions and personal details are protected with reliable security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Assistance</h4>
                      <p>Customer support is available anytime to help with your queries</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Games are designed to provide equal opportunities for all users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Variety of Games</h4>
                      <p>Access a mix of rummy games and slots game options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Potential</h4>
                      <p>Explore a practical way to engage in online earning through skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with 777 Game is simple and hassle-free:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Go to the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Turn on "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹149 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    777 Game places strong emphasis on user safety and data protection. The platform is built with
                    secure systems to ensure that your personal information and transactions remain protected at
                    all times.
                  </p>
                  <p>
                    Payments are processed through trusted methods, making deposits and withdrawals smooth
                    and reliable. The platform also maintains fair gameplay standards, ensuring transparency
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With regular updates and improvements, 777 Game continues to provide a stable and secure
                    environment where users can enjoy gaming and explore online earning opportunities
                    confidently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO 91 SECTION - Only show for Jaiho 91 */}
        {app.slug === 'jaiho-91' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho 91</h2>
              <div className="about-badge">Modern Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho 91 is a modern online gaming platform built for players who enjoy yono games, yono
                  apps, and popular formats like rummy games and slots game. The platform is designed with a
                  clean layout and smooth navigation, so users can quickly explore games and start playing
                  without any complications.
                </p>
                <p>
                  Whether you are just starting out or already familiar with online gaming, Jaiho 91 offers a
                  balanced experience with fast performance and easy access to different game options. It's a
                  suitable choice for users looking to combine entertainment with practical online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹299 signup bonus</strong>, making it easier to explore the platform
                    without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Signup Bonus</h4>
                      <p>Get ₹299 as a welcome bonus and start playing yono games right away</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Enjoy a simple and fast withdrawal process with minimal hassle</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Safe & Secure System</h4>
                      <p>Your personal information and transactions are protected with advanced security</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system designed to provide equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Choices</h4>
                      <p>Play a variety of rummy games and slots game options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Potential</h4>
                      <p>Explore a reliable way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho 91 is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹299 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho 91 focuses on providing a secure and stable environment for its users. The platform uses
                    reliable systems to protect personal data and ensure safe financial transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through trusted methods, making the experience
                    smooth and dependable. The games are regularly monitored to maintain fairness and
                    transparency across all yono apps and gaming categories.
                  </p>
                  <p>
                    With regular updates and system improvements, Jaiho 91 continues to offer a platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT JAIHO 777 SECTION - Only show for Jaiho 777 */}
        {app.slug === 'jaiho-777' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Jaiho 777</h2>
              <div className="about-badge">Easy to Use</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Jaiho 777 is an easy-to-use online gaming platform designed for players who enjoy yono
                  games, yono apps, and popular formats like rummy games and slots game. The platform
                  offers a smooth interface and simple navigation, allowing users to explore games and start
                  playing without any confusion.
                </p>
                <p>
                  It is suitable for both beginners and experienced players who want a reliable and engaging
                  gaming experience. With fast performance and a clean design, Jaiho 777 provides a
                  comfortable environment for users who are interested in both entertainment and online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹45 signup bonus</strong>, making it easy to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹45 as a signup bonus and begin playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Enjoy a smooth and simple withdrawal process with minimal effort</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Your data and transactions are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Customer support is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Game Variety</h4>
                      <p>Access multiple rummy games and slots game options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Jaiho 777 is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹45 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Jaiho 777 focuses on providing a safe and reliable gaming environment for its users. The
                    platform uses trusted systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are handled through secure methods, making the experience smooth and
                    dependable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Jaiho 777 offers a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT YONO RUMMY SECTION - Only show for Yono Rummy */}
        {app.slug === 'yono-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Yono Rummy</h2>
              <div className="about-badge">User Focused</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Yono Rummy is a user-focused online gaming platform designed for players who enjoy yono
                  games, yono apps, and skill-based rummy games, along with engaging slots game options.
                  The platform features a clean layout and smooth navigation, making it easy for users to browse
                  games and start playing without any hassle.
                </p>
                <p>
                  Whether you're new to online gaming or already experienced, Yono Rummy offers a simple and
                  reliable experience. It combines fast performance with an easy interface, creating a comfortable
                  environment for players who want both entertainment and opportunities in online earning.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin with a ₹149 signup bonus</strong>, allowing them to explore the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Signup Bonus</h4>
                      <p>Receive ₹149 as a welcome bonus and start playing yono games right away</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Easy Withdrawals</h4>
                      <p>Withdraw your earnings through a quick and user-friendly process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure System</h4>
                      <p>Your personal information and funds are protected with advanced security measures</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Games are designed to provide equal opportunities for all users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Wide Game Selection</h4>
                      <p>Enjoy a variety of rummy games and slots game options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Yono Rummy is simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹149 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Yono Rummy focuses on maintaining a safe and secure environment for its users. The platform
                    uses reliable systems to protect user data and ensure safe financial transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through trusted methods, making the experience
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and gaming categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Yono Rummy provides a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT 567 SLOTS SECTION - Only show for 567 Slots */}
        {app.slug === '567-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About 567 Slots</h2>
              <div className="about-badge">Exciting Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  567 Slots is an engaging online gaming platform designed for users who enjoy yono games,
                  yono apps, and exciting slots game experiences, along with skill-based rummy games. The
                  platform is built with a simple and responsive interface, allowing players to explore different
                  game options without any confusion.
                </p>
                <p>
                  Whether you're a beginner or someone with prior gaming experience, 567 Slots offers a smooth
                  and enjoyable environment. With fast loading speed and easy navigation, it's a convenient
                  choice for users who want both entertainment and a chance to explore online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹49 signup bonus</strong>, making it easy to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹49 as a signup bonus and start playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Enjoy a quick and simple withdrawal process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Your personal data and transactions are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Game Variety</h4>
                      <p>Access multiple slots game and rummy games options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with 567 Slots is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Sign up using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹49 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots game and rummy games options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    567 Slots focuses on providing a safe and reliable gaming environment for its users. The
                    platform uses trusted systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All payments are handled through secure methods, making the experience smooth and
                    dependable. The gameplay is regularly monitored to maintain fairness and transparency
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With regular updates and improvements, 567 Slots offers a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT YONO SLOTS SECTION - Only show for Yono Slots */}
        {app.slug === 'yono-slots' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Yono Slots</h2>
              <div className="about-badge">Engaging Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  567 Slots is an engaging online gaming platform designed for users who enjoy yono games,
                  yono apps, and exciting slots game experiences, along with skill-based rummy games. The
                  platform is built with a simple and responsive interface, allowing players to explore different
                  game options without any confusion.
                </p>
                <p>
                  Whether you're a beginner or someone with prior gaming experience, 567 Slots offers a smooth
                  and enjoyable environment. With fast loading speed and easy navigation, it's a convenient
                  choice for users who want both entertainment and a chance to explore online earning
                  opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹49 signup bonus</strong>, making it easy to try platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹49 as a signup bonus and start playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Enjoy a quick and simple withdrawal process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Your personal data and transactions are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Game Variety</h4>
                      <p>Access multiple slots game and rummy games options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Yono Slots is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹49 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots game and rummy games options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    567 Slots focuses on providing a safe and reliable gaming environment for its users. The
                    platform uses trusted systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are handled through secure methods, making the experience
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and gaming categories.
                  </p>
                  <p>
                    With regular updates and improvements, 567 Slots offers a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SPIN 777 SECTION - Only show for Spin 777 */}
        {app.slug === 'spin-777' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Spin 777</h2>
              <div className="about-badge">Fast & Easy to Use</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Spin 777 is a fast and easy-to-use online gaming platform designed for players who enjoy yono
                  games, yono apps, and engaging slots game experiences, along with skill-based rummy
                  games. The platform features a simple layout and smooth performance, making it easy for
                  users to explore different games and start playing without any complications.
                </p>
                <p>
                  Whether you're new to online gaming or already familiar with it, Spin 777 provides a comfortable
                  and responsive environment. It's a great choice for users who want to enjoy games casually
                  while also exploring online earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹39 signup bonus</strong>, allowing them to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹39 as a signup bonus and start playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings through a simple and fast process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure System</h4>
                      <p>Your personal information and transactions are protected with advanced security</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Customer support is available anytime for assistance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal chances for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Game Variety</h4>
                      <p>Enjoy multiple slots game and rummy games options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Spin 777 is simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹39 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots game and rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Spin 777 focuses on providing a safe and reliable gaming environment. The platform uses
                    trusted systems to protect user data and ensure secure financial transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are handled through secure methods, making the experience
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Spin 777 provides a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT SPIN WINNER SECTION - Only show for Spin Winner */}
        {app.slug === 'spin-winner' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Spin Winner</h2>
              <div className="about-badge">Dynamic Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Spin Winner is a dynamic online gaming platform built for players who enjoy yono games, yono
                  apps, and a mix of slots game entertainment along with skill-based rummy games. The
                  platform is designed with a clean interface and smooth performance, allowing users to easily
                  browse games and start playing without any confusion.
                </p>
                <p>
                  Whether you're just starting or already familiar with online gaming, Spin Winner offers a
                  balanced experience with quick access and responsive gameplay. It's an ideal option for users
                  who want both entertainment and a chance to explore online earning opportunities in a simple
                  way.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹999 signup bonus</strong>, giving them flexibility to explore
                    multiple games without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹999 as a signup bonus and begin playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Enjoy a quick and hassle-free withdrawal process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Advanced security systems protect your personal data and transactions</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Access a wide range of slots game and rummy games within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a simple and practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Spin Winner is quick and easy:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹999 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots game and rummy games</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Spin Winner focuses on providing a safe and reliable gaming environment for its users. The
                    platform uses trusted systems to protect personal information and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through secure methods, making the experience
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and game categories.
                  </p>
                  <p>
                    With regular updates and improvements, Spin Winner offers a stable platform where users can
                    enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT IND RUMMY SECTION - Only show for IND Rummy */}
        {app.slug === 'ind-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About IND Rummy</h2>
              <div className="about-badge">Well Structured</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  IND Rummy is a well-structured online gaming platform created for players who enjoy yono
                  games, yono apps, and skill-based rummy games, along with engaging slots game options.
                  The platform features a clean and responsive design, making it easy for users to explore
                  different games and start playing without any confusion.
                </p>
                <p>
                  Whether you're new to online gaming or already experienced, IND Rummy offers a smooth and
                  reliable experience. With fast loading speed and simple navigation, it provides a comfortable
                  environment for users who want both entertainment and opportunities in online earning.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can begin with a ₹499 signup bonus</strong>, allowing them to try the platform and explore
                    various games without any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Welcome Bonus</h4>
                      <p>Get ₹499 as a signup bonus and start playing yono games without using your own money</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Quick Withdrawals</h4>
                      <p>Withdraw your earnings easily through a simple and fast process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Your personal information and funds are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Support team is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay</h4>
                      <p>Transparent system ensures equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of rummy games and slots game formats within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with IND Rummy is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the downloaded APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹499 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including rummy games and slots game options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    IND Rummy focuses on maintaining a safe and secure gaming environment for its users. The
                    platform uses reliable systems to protect personal data and ensure secure financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through trusted methods, making the experience
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, IND Rummy provides a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT YONO ARCADE SECTION - Only show for Yono Arcade */}
        {app.slug === 'yono-arcade' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Yono Arcade</h2>
              <div className="about-badge">Lively Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Yono Arcade is a lively online gaming platform built for players who enjoy yono games, yono
                  apps, and a mix of slots game entertainment along with skill-based rummy games. The
                  platform is designed to be simple, fast, and easy to navigate, so users can quickly jump into
                  their favorite games without any confusion.
                </p>
                <p>
                  Whether you're new to online gaming or already experienced, Yono Arcade offers a smooth and
                  responsive experience. It's a great option for users who want a mix of fun gameplay and
                  chance to explore online earning opportunities in a convenient way.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users can get started with a ₹99 signup bonus</strong>, allowing them to try the platform without
                    any initial investment.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Signup Bonus</h4>
                      <p>Get ₹99 as a welcome bonus and begin playing yono games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Easy Withdrawals</h4>
                      <p>Enjoy a simple and quick withdrawal process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Environment</h4>
                      <p>Your personal details and transactions are protected with advanced security systems</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Support</h4>
                      <p>Customer support is available anytime to assist you</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Games are designed to provide equal opportunities to all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎲</div>
                    <div className="feature-content">
                      <h4>Game Variety</h4>
                      <p>Access multiple slots game and rummy games options within yono apps</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💎</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunity</h4>
                      <p>Explore a practical way of online earning through engaging gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install</h3>
                <p className="section-intro">Getting started with Yono Arcade is quick and straightforward:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official website and click on "Download APK"</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Open the APK file and complete the installation</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Log in and claim your ₹99 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Start playing your favorite yono games, including slots game and rummy games options</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Yono Arcade focuses on providing a safe and reliable gaming experience for its users. The
                    platform uses trusted systems to protect personal data and ensure secure financial transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through secure methods, making the process
                    smooth and dependable. The gameplay is regularly monitored to maintain fairness and
                    transparency across all yono apps and game categories.
                  </p>
                  <p>
                    With continuous updates and improvements, Yono Arcade provides a stable platform where
                    users can enjoy gaming and explore online earning opportunities with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT YES SPIN SECTION - Only show for Yes Spin */}
        {app.slug === 'yes-spin' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Yes Spin</h2>
              <div className="about-badge">Modern Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Yes Spin is a fast-growing online gaming platform designed for users who enjoy exciting yono
                  games, popular yono apps, skill-based rummy games, and entertaining slots games in one
                  place. The platform offers a smooth and user-friendly experience, making it easy for both
                  beginners and experienced players to explore different gaming options without any difficulty.
                </p>
                <p>
                  With modern gameplay features and a secure environment, Yes Spin provides users with a
                  reliable platform for entertainment and online earning opportunities. Whether you enjoy strategic
                  rummy games or fun-filled slots games, the app delivers a balanced gaming experience with
                  smooth performance and easy navigation.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>One of the biggest highlights of Yes Spin is its attractive ₹299 signup bonus for new users</strong>. After
                    registering, players can instantly claim the bonus and start exploring different yono games
                    without needing a large initial deposit.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>₹299 Signup Bonus</h4>
                      <p>New users receive a ₹299 welcome bonus after registration, allowing them to start playing yono games and other popular games instantly</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Multiple Gaming Categories</h4>
                      <p>Enjoy a wide collection of rummy games, slots games, and trending yono apps designed for entertainment and skill-based gameplay</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>The platform supports quick and simple withdrawal options with an easy process for users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Platform</h4>
                      <p>Yes Spin uses advanced security systems to keep user information and transactions safe and protected</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">📱</div>
                    <div className="feature-content">
                      <h4>Smooth User Experience</h4>
                      <p>The app is optimized for mobile users with a clean interface and easy navigation for hassle-free gaming</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Dedicated customer support is available to assist users whenever needed</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Games are designed with fair play systems to provide equal opportunities for all users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunities</h4>
                      <p>Users can explore online earning possibilities through engaging and skill-based gaming activities</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install Yes Spin</h3>
                <p className="section-intro">Getting started with Yes Spin is simple and quick:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official Yes Spin website</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Click on the "Download APK" button</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your mobile settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Install the APK file on your device</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Claim your ₹299 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">7</div>
                    <div className="step-content">Start enjoying yono games, rummy games, and slots games instantly</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Yes Spin focuses on providing a safe and trusted gaming environment for all users. The
                    platform uses secure technology to protect personal information and ensure smooth financial
                    transactions.
                  </p>
                  <p>
                    All deposits and withdrawals are processed through reliable payment methods for a secure
                    experience. Regular updates and system improvements help maintain stable performance
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With its user-friendly design, fair gameplay system, and exciting gaming options, Yes Spin is
                    becoming a popular choice among users looking for entertaining yono games, engaging rummy
                    games, and modern slots games along with practical online earning opportunities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}


        {/* ABOUT EVER 777 SECTION - Only show for Ever 777 */}
        {app.slug === 'ever-777' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Ever 777</h2>
              <div className="about-badge">Popular Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Ever 777 is an exciting online gaming platform built for players who enjoy modern yono games,
                  trending yono apps, competitive rummy games, and entertaining slots games. The platform
                  offers a smooth and easy-to-use experience, making it suitable for both new and experienced
                  users who want fast and enjoyable gameplay on mobile devices.
                </p>
                <p>
                  With a clean interface and multiple gaming options, Ever 777 gives users access to a variety of
                  skill-based and entertainment-focused games in one app. Whether you like playing classic
                  rummy games or colorful slots games, the platform provides a balanced gaming experience with
                  stable performance and simple navigation.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users on Ever 777 also receive a ₹19 signup bonus after registration</strong>, allowing them to
                    explore yono games and different game categories without needing a large starting amount.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>₹19 Signup Bonus</h4>
                      <p>Get a ₹19 welcome bonus instantly after signup and start exploring yono games and popular gaming categories</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Variety of Games</h4>
                      <p>Play multiple rummy games, slots games, and trending yono apps all in one platform</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast & Easy Withdrawals</h4>
                      <p>The platform supports simple withdrawal options with a user-friendly process</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Gaming Environment</h4>
                      <p>Ever 777 uses reliable security systems to help protect user data and financial transactions</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">📱</div>
                    <div className="feature-content">
                      <h4>Smooth Mobile Experience</h4>
                      <p>The app is optimized for Android users with fast loading speeds and easy gameplay controls</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Assistance</h4>
                      <p>Customer support is available to help users with account or gaming-related issues anytime</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay System</h4>
                      <p>Games are designed to maintain transparency and provide equal opportunities for players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunities</h4>
                      <p>Users can explore online earning opportunities through skill-based gameplay and engaging gaming activities</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install Ever 777</h3>
                <p className="section-intro">Getting started with Ever 777 is quick and simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official Ever 777 website</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Click on the "Download APK" option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Install the APK file on your smartphone</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Claim your ₹19 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">7</div>
                    <div className="step-content">Start playing yono games, rummy games, and slots games instantly</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Ever 777 focuses on creating a secure and trusted gaming experience for users. The platform
                    uses protected systems to keep personal information and payment activities safe.
                  </p>
                  <p>
                    Deposits and withdrawals are processed through reliable payment methods for smooth
                    transactions. Regular updates help improve app performance and maintain fair gameplay
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With its easy interface, multiple game options, and beginner-friendly signup bonus, Ever 777 is
                    becoming a popular choice for users interested in yono games, rummy games, slots games,
                    and online earning opportunities through mobile gaming.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT BOSS RUMMY SECTION - Only show for Boss Rummy */}
        {app.slug === 'boss-rummy' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Boss Rummy</h2>
              <div className="about-badge">Premium App</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Boss Rummy is a modern online gaming platform made for users who enjoy exciting yono
                  games, trusted yono apps, competitive rummy games, and entertaining slots games in one
                  place. The app is designed with a simple and smooth interface, allowing users to easily access
                  different gaming categories without confusion.
                </p>
                <p>
                  Whether you are a beginner or an experienced player, Boss Rummy offers a balanced mix of
                  entertainment and skill-based gameplay. The platform focuses on providing a fast, secure, and
                  user-friendly gaming experience for players who want to enjoy online gaming and explore online
                  earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users on Boss Rummy receive a ₹91 signup bonus after registration</strong>, making it easy to get
                    started and try different yono games without a large initial deposit.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>₹91 Signup Bonus</h4>
                      <p>Get a ₹91 welcome bonus instantly after signup and start exploring exciting yono games and gaming categories</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Multiple Game Options</h4>
                      <p>Enjoy a variety of rummy games, slots games, and trending yono apps all within a single platform</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>Boss Rummy supports quick and smooth withdrawal options for a better user experience</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Gaming Platform</h4>
                      <p>The app uses advanced security systems to protect user information and payment transactions</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">📱</div>
                    <div className="feature-content">
                      <h4>Easy-to-Use Interface</h4>
                      <p>The platform is optimized for mobile gaming with simple navigation and smooth gameplay performance</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Dedicated support is available anytime to help users with account or gameplay-related issues</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair Gameplay Experience</h4>
                      <p>Games are designed with transparent systems to maintain fairness for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunities</h4>
                      <p>Users can explore online earning opportunities through engaging and skill-based gameplay</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install Boss Rummy</h3>
                <p className="section-intro">Getting started with Boss Rummy is simple:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official Boss Rummy website</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Click on the "Download APK" button</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your device settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Install the APK file on your smartphone</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Claim your ₹91 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">7</div>
                    <div className="step-content">Start playing yono games, rummy games, and slots games instantly</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Boss Rummy focuses on providing a safe and reliable gaming environment for users. The
                    platform uses protected systems to keep personal details and transactions secure.
                  </p>
                  <p>
                    All deposits and withdrawals are handled through trusted payment methods to ensure smooth
                    financial processing. Regular updates help improve app stability and maintain fair gameplay
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With its easy interface, attractive signup bonus, and multiple gaming options, Boss Rummy is
                    becoming a popular choice among users looking for yono games, rummy games, slots games,
                    and practical online earning opportunities through mobile gaming.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ABOUT RUMMY 888 SECTION - Only show for Rummy 888 */}
        {app.slug === 'rummy-888' && (
        <div className="about-section">
          <div className="about-container">
            <div className="about-header">
              <h2 className="about-title">About Rummy 888</h2>
              <div className="about-badge">Featured Platform</div>
            </div>
            
            <div className="about-content">
              <div className="about-description">
                <p>
                  Rummy 888 is a popular online gaming platform created for players who enjoy exciting yono
                  games, modern yono apps, skill-based rummy games, and entertaining slots games. The
                  platform is designed with a simple and user-friendly interface, making it easy for users to
                  explore different games and enjoy smooth gameplay on mobile devices.
                </p>
                <p>
                  Whether you are new to online gaming or already experienced, Rummy 888 offers a
                  combination of entertainment and strategic gameplay. The app provides fast performance, easy
                  navigation, and multiple gaming categories for users who want an enjoyable gaming experience
                  along with online earning opportunities.
                </p>
                <div className="signup-bonus">
                  <div className="bonus-icon">🎁</div>
                  <div className="bonus-text">
                    <strong>New users on Rummy 888 receive a ₹45 signup bonus after registration</strong>, allowing them to start
                    exploring yono games and other popular gaming options instantly.
                  </div>
                </div>
              </div>

              <div className="features-section">
                <h3 className="section-title">Key Features & Benefits</h3>
                <div className="features-grid">
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>₹45 Signup Bonus</h4>
                      <p>Get a ₹45 welcome bonus after signup and start playing exciting yono games without a large starting investment</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎮</div>
                    <div className="feature-content">
                      <h4>Multiple Gaming Categories</h4>
                      <p>Enjoy a wide collection of rummy games, slots games, and trending yono apps in one platform</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💸</div>
                    <div className="feature-content">
                      <h4>Fast Withdrawals</h4>
                      <p>Rummy 888 offers a smooth and simple withdrawal process for users</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🔒</div>
                    <div className="feature-content">
                      <h4>Secure Gaming Experience</h4>
                      <p>The platform uses advanced security systems to protect personal information and transactions</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">📱</div>
                    <div className="feature-content">
                      <h4>Smooth Mobile Performance</h4>
                      <p>The app is optimized for Android devices with fast loading and easy controls</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">🎧</div>
                    <div className="feature-content">
                      <h4>24/7 Customer Support</h4>
                      <p>Customer support is available anytime to assist users with gaming or account-related issues</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">⚖️</div>
                    <div className="feature-content">
                      <h4>Fair & Transparent Gameplay</h4>
                      <p>Games are managed through fair systems to provide equal opportunities for all players</p>
                    </div>
                  </div>
                  
                  <div className="feature-card">
                    <div className="feature-icon">💰</div>
                    <div className="feature-content">
                      <h4>Online Earning Opportunities</h4>
                      <p>Users can explore online earning opportunities through engaging and skill-based gaming activities</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="installation-section">
                <h3 className="section-title">How to Download & Install Rummy 888</h3>
                <p className="section-intro">Getting started with Rummy 888 is simple and quick:</p>
                <div className="steps-list">
                  <div className="step-item">
                    <div className="step-number">1</div>
                    <div className="step-content">Visit the official Rummy 888 website</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">2</div>
                    <div className="step-content">Click on the "Download APK" option</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">3</div>
                    <div className="step-content">Enable "Install from Unknown Sources" in your phone settings</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">4</div>
                    <div className="step-content">Install the APK file on your smartphone</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">5</div>
                    <div className="step-content">Register using your mobile number</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">6</div>
                    <div className="step-content">Claim your ₹45 signup bonus</div>
                  </div>
                  <div className="step-item">
                    <div className="step-number">7</div>
                    <div className="step-content">Start playing yono games, rummy games, and slots games instantly</div>
                  </div>
                </div>
              </div>

              <div className="security-section">
                <h3 className="section-title">Safety & Security</h3>
                <div className="security-content">
                  <p>
                    Rummy 888 focuses on creating a safe and reliable platform for online gaming users. The app
                    uses secure systems to help protect personal details and financial transactions.
                  </p>
                  <p>
                    Deposits and withdrawals are processed through trusted payment methods for a smooth
                    experience. Regular platform updates help maintain fair gameplay and stable performance
                    across all yono apps and gaming categories.
                  </p>
                  <p>
                    With its beginner-friendly interface, attractive signup bonus, and multiple gaming options,
                    Rummy 888 is becoming a preferred choice for users interested in yono games, rummy games,
                    slots games, and practical online earning opportunities through mobile gaming.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* RELATED APPS */}

        <div className="detail-heading" style={{display:'flex',justifyContent:'space-between'}}>
          <h2 className="related-title">Other Related Apps</h2>

          <Link to="/">
            <button className="back-btn">⬅ Back</button>
          </Link>
        </div>


        <div className="related-container">

          {apps
            .filter((a) => a._id !== app._id)
            .map((a) => (

            <div key={a._id} className="related-card">

              <div className="related-left">

                <img
                  src={a.icon}
                  alt={a.name}
                  className="detail-icon"
                />

                <div>
                  <h3>{a.name}</h3>
                  <p className="bonus">🎁 Bonus {a.bonus}</p>
                  <p className="withdraw">🏦 Min Withdraw {a.withdraw}</p>
                </div>

              </div>

              <Link to={`/${a.slug}`}>
                <button className="btn">Download</button>
              </Link>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
};

export default AppDetail;