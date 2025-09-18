import React from "react";
import "@/landing_page/home/Hero.css";

const Hero = () => {
  return (
    <section className="hero-section mt-12">
      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-left">
          <h1>
            Pioneering the Future of Investment <br />
            Through Technology & Innovation
          </h1>
          <p>
            From humble beginnings in 2010 to revolutionizing how India invests,
            our mission has always been to break barriers in finance.
          </p>

          <div className="hero-box">
            <p>
              We launched on August 15th, 2010, with a mission to eliminate
              barriers for Indian investors. “QuantX” represents our commitment
              to zero barriers and complete transparency.
            </p>
            <p>
              Our low-cost model and powerful tech enable us to top
              brokerages, powering millions of trades annually.
            </p>
            <p>
              We also run open online learning initiatives to empower users with
              financial knowledge. Through our incubator, we support fintech
              startups in building India’s financial ecosystem.
            </p>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="hero-right">
          <h2>Meet the People</h2>

          <div className="founder-card">
            <img
              className="profile-img"
              src="media/images/nithinKamath.jpg"
              alt="Nithin Kamath"
            />
            <h3>Nithin Kamath</h3>
            <p className="position">Founder & CEO</p>
            <p>
              A decade-long trader turned entrepreneur, Nithin founded QuantX to
              transform finance in India. A visionary shaping India’s investing
              journey.
            </p>
          </div>

          <div className="team-grid">
            {[
              { name: "Nikhil Kamath", position: "Co-founder & CIO", img: "media/images/p1.jpg" },
              { name: "Dr. Kailash Nadh", position: "CTO", img: "media/images/p2.jpg" },
              { name: "Venu Madhav", position: "COO", img: "media/images/p3.jpg" },
              { name: "Hanan Delvi", position: "Operations Director", img: "media/images/p4.jpg" },
              { name: "Seema Patil", position: "Director", img: "media/images/p5.jpg" },
            ].map((person, i) => (
              <div className="team-member" key={i}>
                <img className="profile-img-sm" src={person.img} alt={person.name} />
                <h4>{person.name}</h4>
                <p className="position">{person.position}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
