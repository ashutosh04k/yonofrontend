import { Link } from "react-router-dom";

const FeaturedContent = () => {
  return (
    <div className="featured-section">

      <h2>Featured Yono Games & Apps</h2>

      <p>
        This carefully chosen collection provides a seamless and dependable gaming
        experience if you're searching for the greatest Yono games and Yono apps.
        These apps are made for people who prefer convenience and entertainment,
        with features like fast gameplay, simple navigation, and daily incentives.
      </p>
      <Link to="/yono-777">
      <h3>Yono 777 – Classic Gaming Experience</h3>
      </Link>
      <p>
        One of the most well-known brands in Yono games is Yono 777. It is a preferred
        choice for users seeking reliable Yono apps because of its fluid UI and
        captivating gameplay.
      </p>
      <Link to="/yono-rummy">
      <h3>Yono Rummy – Popular Choice for Rummy Games</h3>
      </Link>
      <p>
        Yono Rummy was created especially for players who love rummy games. It is
        appropriate for both novice and seasoned players searching for dependable
        Yono games because of its many formats and simple gaming.
      </p>

      <Link to="/yono-slots">
      <h3>Yono Slots – Spin-Based Fun & Rewards</h3>
      </Link>
      <p>
        Yono Slots specializes in spin-style yono games that are visually appealing
        and simple to play. For those who prefer short game sessions within modern
        Yono apps, it's an excellent choice.
      </p>

      <Link to="/yono-games">
      <h3>Yono Games – All-in-One Gaming Hub</h3>
      </Link>
      <p>
        Yono Games acts as a complete hub where users can explore different types
        of yono games in one place. From casual play to more engaging formats, it
        brings together multiple options under a single yono app.
      </p>

      <h4>Featured apps include</h4>

      <div className="featured-links">
        {[
          "Maha game",
          "ind club",
          "spin101",
          "jaiho spin",
          "spin crush",
          "IND slots",
          "Hi rummy",
          "ok rummy",
          "share slots",
          "saga slots",
          "yono rummy",
          "yono slots",
          "IND rummy",
          "Jaiho arcade"
        ].map((app, index) => {
          const slug = app.toLowerCase().replace(/\s+/g, "-");
          const camelCaseName = app.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());

          return (
            <Link key={index} to={`/${slug}`} className="link-item">
              {camelCaseName} {index < 13 ? "• " : ""}
            </Link>
          );
        })}
      </div>

        <h2>Start Smart: Beginner Tips for Yono Games & Apps</h2>
      <p>Getting started with yono games on allyonogamess.org is quick and exciting, but
following a smart approach can make your experience even better from day one.
Whether you're exploring yono apps for the first time or already familiar with rummy
games, these practical tips will help you play confidently and enjoy every moment.</p>

      <h3>1. Start with Easy & Familiar Games</h3>
      <p>If you're new to yono games, begin with simple options that are easy to understand.
Rummy games are a great starting point because they follow familiar rules and help you
build confidence. Once you're comfortable, you can explore advanced and premium
games available on different yono apps.</p>

      <h3>2. Choose the Right Yono App</h3>
      <p>Using trusted and updated yono apps ensures smooth gameplay and quick access to
your favorite games. Instead of searching randomly, stick to reliable platforms like
allyonogamess.org where you can find organized collections of the latest yono games in
one place.</p>

      <h3>3. Check Game Reviews & Ratings</h3>
      <p>Before trying any new game, always check user reviews and ratings. This helps you
understand gameplay quality, features, and user experience. Many experienced players
share insights about rummy games and other yono games, which can help you choose
the best option faster.</p>

      <h3>4. Play Smart, Not Non-Stop</h3>
      <p>Consistency is good, but overplaying can reduce focus. Take short breaks while playing
yono games to stay sharp and enjoy better performance. A refreshed mind helps you
make smarter decisions, especially in skill-based rummy games.</p>

    </div>
  );
};

export default FeaturedContent;