import React from 'react';
import { bookingFormUrl, bookingEmail } from '../Config';
import '../css/bookCTA.css';

const BookCTA = () => (
  <div className="bookCTA">
    <a className="bookButton" href={bookingFormUrl} target="_blank" rel="noopener noreferrer">Book the Band</a>
    <div className="contactInfo">
      <a href={`mailto:${bookingEmail}`}>{bookingEmail}</a>
    </div>
  </div>
);

export default BookCTA;
