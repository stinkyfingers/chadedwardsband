import React from 'react';
import { UpcomingDates } from './Tour';
import BookCTA from './BookCTA';

import img from '../images/chad-edwards-band_poster-desert_image-only.jpg';

import '../css/home.css';

const Home = ({
  upcomingDates,
}) => {
  return <div className='Home'>
    <div className='imageContainer'>
      <img className='bandImage' src={img} alt='Chad Edwards Band' />
    </div>
    <BookCTA />
    <UpcomingDates dates={upcomingDates} />
  </div>
};

export default Home;