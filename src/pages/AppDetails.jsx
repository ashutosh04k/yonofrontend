import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "./appDetail.css";
import Header from "../components/Header";
import Footer from "./Footer";
import axios from "axios";
import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";

const API = "https://yono-0fu1.onrender.com/api/apps";

const AppDetail = () => {

  
  const [apps, setApps] = useState([]);
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const { slug } = useParams();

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

      <Helmet>
        <title>
          {String(
            app.metatitle
              ? `${app.metatitle}`
              : `${app.name?.trim()} Download APK 2026`
          )}
        </title>

        <meta
          name="description"
          content={String(
            app.metadescription ||
              `${app.name?.trim()} download latest version`
          )}
        />
      </Helmet>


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


        {/* RELATED APPS */}

        <div className="detail-heading" style={{display:'flex',justifyContent:'space-between'}}>
          <h2 className="related-title">Other Related Apps</h2>

          <Link to="/">
            <button className="back-btn">⬅ Back</button>
          </Link>
        </div>


        <div className="related-container">

          {apps
            ?.filter((a) => a._id !== app._id)
            ?.map((a) => (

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