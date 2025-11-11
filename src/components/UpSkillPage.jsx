import React from 'react';
import './UpSkillPage.css';

import bgVideo from '../assets/bgvideo.mp4';


const UpSkillPage = () => {
  const courses = [
    {
      id: 1,
      title: 'Lesson 1',
      description: 'Get to learn about Password Cracking with mentor.',
      link: 'https://youtu.be/fo6NVFmKKdU?si=FAUGPTtfgBHvs6jo'
    },
    {
      id: 2,
      title: 'Connect with our community',
      description: 'Byte Hunters.',
      link: 'https://www.linkedin.com/in/byte-hunters-21925738a'
    },
    {
      id: 3,
      title: 'Lesson 2',
      description: 'Paasword cracking with crunch.',
      link: 'https://youtu.be/lSERwW90mVI?si=pC9sUgIkTShart4K'
    }
  ];

 return (
    <div className="upskill-page">
      {/* --- Yahan pe video background add kiya hai --- */}
      <div className="upskill-video-background">
      <video loop muted playsInline controls style={{ width: '100%', height: 'auto', position: 'relative', zIndex: 10 }}>
    <source src={bgVideo} type="video/mp4" />
    Your browser does not support the video tag.
</video>
      </div>

      <div className="container">
        <h1 className="upskill-title">UpSkill with COmrades</h1>
        <p className="upskill-subtitle">level up with the team cOmrades</p>
        
        <div className="courses-grid">
          {courses.map(course => (
            <div key={course.id} className="course-card">
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <a href={course.link} target="_blank" rel="noopener noreferrer" className="course-button">
                Start Course
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};


export default UpSkillPage;