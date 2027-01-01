import React from 'react';

import '../css/about.css';
import fb from '../images/fb_logo.png'
import ig from '../images/Instagram_icon.png'
import yt from '../images/yt_icon_red_digital.png'
import { youtubeUrl } from '../Config';
import BookCTA from './BookCTA';

const performanceFormats = [
  { name: 'Solo', description: 'Intimate acoustic entertainment.' },
  { name: 'Duo', description: 'Acoustic music and vocal harmonies.' },
  { name: 'Trio', description: 'Versatile three-musician format.' },
  { name: 'Full Band', description: 'The full country-rock experience.' },
];

const About = () => {
  return <div className="About">
    <a href={'https://www.facebook.com/ChadEdwardslive'} target='_'><img className='fb' src={fb} alt='Chad Edwards Band Facebook' /></a>
    <a href={'https://www.instagram.com/chadedwardsband/'} target='_'><img className='fb' src={ig} alt='Chad Edwards Band Instagram' /></a>
    <a href={youtubeUrl} target='_'><img className='fb' src={yt} alt='Chad Edwards Band YouTube' /></a>
    <div className="summary">
      <section className="band-bios">
        <header>
          <h1>The Chad Edwards Band</h1>
          <h2>Meet the Band</h2>
        </header>

        <section className="performance-formats">
          <h2>Performance Formats</h2>
          <div className="formatGrid">
            { performanceFormats.map(({ name, description }) => (
              <div className="formatCard" key={name}>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            )) }
          </div>
        </section>

        <article className="band-member">
          <h2>Chad</h2>
          <p><strong>Lead vocals • Guitar • Fiddle</strong></p>
          <p>
            Chad is a Minnesota-based recording artist, songwriter and founder of the Chad Edwards
            Band. He began playing fiddle at age ten with California's old-time fiddlers and sang
            in church. After performing with several California bands, he moved to Minnesota, where
            he has performed in multiple bands since 1995. He developed his guitar and vocal skills,
            wrote and produced his first album of original music by age 19, released his debut in
            1998 and released an EP in 2014. His accomplished, Nashville-style vocals, guitar and
            fiddle deliver a soulful country sound that captivates audiences.
          </p>
        </article>

        <article className="band-member">
          <h2>Mikey</h2>
          <p><strong>Bass • Lead &amp; backing vocals</strong></p>
          <p>
            Mikey picked up the bass at age 12 and has been playing across a wide range of musical
            genres ever since. He has performed alongside Chad since 2012, contributing bass, lead
            vocals and backing harmonies. Influenced by everything from punk rock to ambient music,
            Mikey brings versatility, melodic sensibility and a strong rhythmic foundation to every
            performance.
          </p>
        </article>

        <article className="band-member">
          <h2>James</h2>
          <p><strong>Drums • Lead &amp; backing vocals</strong></p>
          <p>
            James grew up surrounded by music, with his earliest memories being Alabama and
            Oakridge Boys records playing at home. He began performing at a young age—first on
            piano, then drums—and has since played thousands of country music shows across the
            upper Midwest at venues and events of all sizes. In addition to drumming, he enjoys
            singing, writing music, and applying for modeling jobs.
          </p>
        </article>

        <article className="band-member">
          <h2>John</h2>
          <p><strong>Guitar • Lead &amp; backing vocals</strong></p>
          <p>
            John brings two decades of professional performing experience as a guitarist and
            vocalist. His musical influences span country, rock, soul and metal, giving him a
            versatile approach to guitar and vocal harmonies. He draws on that diverse background
            in his lead and backing vocals and guitar work. His Hummel collection is internationally renowned.
          </p>
        </article>

        <BookCTA />
      </section>
    </div>
  </div>
};

export default About;
