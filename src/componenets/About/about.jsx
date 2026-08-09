import './about.css'
import React from 'react'
import profile from '../../assets/profile.jpg'

const skills = [
  { icon: '⬡', title: 'Frontend', desc: 'React, JavaScript, HTML/CSS — pixel-perfect interfaces that feel alive.' },
  { icon: '◈', title: 'Backend', desc: 'Node.js, REST APIs, databases — robust systems behind the scenes.' },
  { icon: '◉', title: 'Design', desc: 'Figma, UI/UX principles — I bridge the gap between design and code.' },
]

const tags = ['React', 'JavaScript', 'Node.js', 'CSS', 'Git', 'Figma', 'REST APIs', 'MongoDB']

function About() {
  return (
    <section className='about' id="about" aria-label="About section">
      <div className='section-wrapper'>
        <div className='about__inner'>
          <span className='section-label'>About me</span>

          <div className='about__grid'>
            {/* Left: Bio */}
            <div className='about__bio'>
              <img
                src={profile}
                alt='Lawrence Maurice'
                className='about__profile-pic animate-fade-up'
              />
              <h2 className='animate-fade-up delay-1'>
                Building with purpose,<br />
                <em>designing with soul</em>
              </h2>
              <p className='about__bio-text animate-fade-up delay-2'>
                I'm Lawrence Maurice — a full-stack developer who loves turning
                complex problems into clean, intuitive solutions. Based somewhere
                between a terminal and a Figma board.
              </p>
              <p className='about__bio-text animate-fade-up delay-3'>
                When I'm not writing code, I'm obsessing over typography,
                studying design systems, and figuring out what makes interfaces
                feel truly effortless.
              </p>
              <div className='about__tag-list animate-fade-up delay-4'>
                {tags.map(tag => (
                  <span key={tag} className='about__tag'>{tag}</span>
                ))}
              </div>
            </div>

            {/* Right: Skill cards */}
            <div className='about__cards'>
              {skills.map((s, i) => (
                <div
                  key={s.title}
                  className={`about__card animate-fade-up delay-${i + 2}`}
                  id={`about-skill-${s.title.toLowerCase()}`}
                >
                  <span className='about__card-icon'>{s.icon}</span>
                  <div className='about__card-title'>{s.title}</div>
                  <div className='about__card-desc'>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className='about__stats animate-fade-up delay-5'>
            {[
              { number: '3+', label: 'Years coding' },
              { number: '20+', label: 'Projects built' },
              { number: '100%', label: 'Commitment' },
            ].map(stat => (
              <div key={stat.label} className='about__stat'>
                <div className='about__stat-number'>{stat.number}</div>
                <div className='about__stat-label'>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
