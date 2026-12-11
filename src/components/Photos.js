import React from 'react';
import Modal from 'react-modal';
import '../css/photos.css';

import { listPublicPhotos } from '../Api';

Modal.setAppElement('#root');

const Photos = ({ setErr }) => {
  const [photoFilenames, setPhotoFilenames] = React.useState([]);
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    setLoading(true);
    listPublicPhotos()
      .then((res) => {
        setPhotoFilenames (res);
      })
      .catch((err) => {
        setErr(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [setErr]);
  const bucketUrl = 'https://chadedwardspublicimages.s3.amazonaws.com';

  return (
    <div className="publicPhotosPage">
      { loading && (<div>Loading Photos...</div>)}
      {photoFilenames.map((filename, index) => (
        <img
          key={index}
          src={`${bucketUrl}/${filename}`}
          alt={`${index + 1}`}
          className="publicPhotoThumb"
          onClick={() => setSelected(filename)}
        />
      ))}
      <Modal
        isOpen={!!selected}
        onRequestClose={() => setSelected(null)}
        contentLabel="Photo"
        style={{
          overlay: {
            backgroundColor: 'rgba(3, 16, 30, .85)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '10'
          },
          content: {
            position: 'static',
            inset: 'auto',
            background: 'var(--night)',
            border: '1px solid var(--divider)',
            borderRadius: '4px',
            padding: '1em',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          },
        }}
      >
        <img src={`${bucketUrl}/${selected}`} alt="" className="publicPhotoEnlarged" />
        <div className="closePhoto"><button onClick={() => setSelected(null)}>Close</button></div>
      </Modal>
    </div>
  );
};

export default Photos;
