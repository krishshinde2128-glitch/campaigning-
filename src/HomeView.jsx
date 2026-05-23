import React from 'react';

export default function HomeView() {
  return (
    <div className="newspaper-container">
      <header>
        <div className="masthead">THE SENIOR SCOPE</div>
        <div className="sub-header">
          <span>Campaign Special | Vote VAISHVI RAMI for Grade 12 Rep</span>
        </div>
      </header>

      <main>
        <section className="article-body">
          <div className="article-content left-column">
            <h2 className="sub-headline" style={{ fontWeight: 'bold', fontSize: '1.3em', marginBottom: '10px' }}>The Candidate Profile: Proven Leadership</h2>
            <p style={{ textAlign: 'justify' }}>
              As the Class of 2027 enters its final and most critical year, having experienced leadership on the Student Activity Council (SAC) is vital. Vaishvi is running for Grade 12 Representative, bringing a proven track record as a president of multiple clubs in the previous years and dedicated student advocate to the ballot.
            </p>
            <p style={{ textAlign: 'justify' }}>
              With senior year balancing post-secondary planning and heavy exam schedules, Vaishvi has the organizational experience to ensure the graduate experience is unforgettable, smooth, and highly spirited.
            </p>

            <h2 className="sub-headline" style={{ fontWeight: 'bold', fontSize: '1.3em', marginTop: '25px', marginBottom: '10px' }}>The Campaign Manifesto: Unity & Openness</h2>
            <p style={{ textAlign: 'justify' }}>
              At the core of Vaishvi’s platform is a deep commitment to celebrating the rich culture and diversity of the student body, ensuring every background is represented in senior events. Furthermore, Vaishvi believes true leadership requires humility and growth, standing firmly on a philosophy of openness to feedback, fresh ideas, and constructive criticism. Believing strongly in accountability and second chances, Vaishvi is dedicated to fostering an inclusive grade culture where every student is heard, respected, and given the space to thrive.
            </p>
          </div>

          <div className="article-content right-column photo-container">
            <img
              src="/main-campaign-photo.jpg"
              alt="Vaishvi Rami"
              className="vintage-photo"
            />
          </div>
        </section>

        <section className="full-width-blueprint" style={{ marginTop: '40px', padding: '0 10px' }}>
          <h2 className="sub-headline" style={{ fontWeight: 'bold', fontSize: '1.4em', marginBottom: '25px', textAlign: 'center', borderTop: '2px solid #2b2b2b', borderBottom: '2px solid #2b2b2b', padding: '10px 0' }}>The Senior Year Blueprint</h2>
          <ul style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '40px 30px', 
            textAlign: 'justify', 
            paddingLeft: '20px', 
            margin: '0', 
            listStyleType: 'disc' 
          }}>
            <li><strong style={{ fontSize: '1.1em' }}>Premium Senior Events:</strong> Advocating for memorable milestones, including Senior Sunrise/Sunset, inclusive cultural celebrations, and prom fundraising to keep student costs down.</li>
            <li><strong style={{ fontSize: '1.1em' }}>Direct Advocacy:</strong> Establishing a transparent feedback system so senior ideas regarding themes, spirit wear, and events go straight to the SAC table.</li>
            <li><strong style={{ fontSize: '1.1em' }}>Academic Balance:</strong> Supporting grad-focused wellness initiatives and peer networks to help reduce stress during peak exam seasons.</li>
          </ul>
        </section>

        <div className="quote-box" style={{ 
          borderTop: '4px double #2b2b2b', 
          borderBottom: '4px double #2b2b2b', 
          padding: '30px 20px', 
          margin: '40px 0', 
          textAlign: 'center', 
          fontStyle: 'italic', 
          fontSize: '1.6em',
          fontWeight: 'bold',
          lineHeight: '1.4'
        }}>
          "Experience matters. Vaishvi brings the proven organizational skills and inclusive mindset needed to turn senior ideas into reality with zero learning curve."
        </div>
      </main>

      <footer className="newspaper-footer" style={{ textAlign: 'center', borderTop: '2px solid #2b2b2b', paddingTop: '30px', marginTop: '40px', paddingBottom: '20px' }}>
        <h3 style={{ fontWeight: 'bold', fontSize: '1.3em', marginBottom: '20px' }}>
          The Verdict is In: Better than paper flowers, better than origami, the choice is clear—the choice is Rami.
        </h3>
        <h2 style={{ fontWeight: 'bold', fontSize: '2em', margin: '25px 0', fontFamily: 'Impact, Oswald, sans-serif', textTransform: 'uppercase', letterSpacing: '1px' }}>
          ELECT VAISHVI FOR GRADE 12 REPRESENTATIVE.
        </h2>
        <p style={{ fontWeight: 'bold', fontSize: '1.2em', marginBottom: '25px' }}>
          Experienced leadership. Senior-focused. Action-driven.
        </p>
        <p style={{ fontSize: '0.9rem', fontWeight: 'normal' }}>
          Follow @vaisvhi4_12rep for more information.
        </p>
      </footer>
    </div>
  );
}
