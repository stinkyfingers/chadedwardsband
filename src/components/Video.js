import React from 'react';
import '../css/video.css';

const youtubeVideos = [
  { id: 'znTXnsJBkJ8', title: '2027 Promo Reel' },
  { id: '-8ByeyPtqnY', title: 'Fireman/Chattahoochie' },
  { id: '81snkLhrQn4', title: 'Cover Me Up' },
  { id: 'wNyy2h6PwY0', title: 'Fast Car' },
  { id: 'ol5o4_IB7Xw', title: 'Head Over Boots' },
  { id: 'M8n8Hvirr5w', title: 'Dust On The Bottle' },
];

const Video = () => {
  return (
    <div className='video'>
      <ul className='video-list'>
        {youtubeVideos.map(({ id, title }) => (
          <li key={id}>
            <h5>{title}</h5>
            <iframe
              className='video-player'
              src={`https://www.youtube.com/embed/${id}`}
              title={title}
              allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
              allowFullScreen
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Video;