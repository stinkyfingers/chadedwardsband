import React from 'react';
import fullBandStagePlot from '../images/stage_plot.jpeg';
import epkPdf from '../documents/chad-edwards-band-2027-epk.pdf';
import '../css/tech.css';

const epkContext = require.context('../images/epk', false, /\.(png|jpe?g)$/);
const epkImages = epkContext.keys().map((key) => ({
  name: key.replace('./', ''),
  url: epkContext(key),
}));

// index 0 = channel 1
const inputChannels = [
  'Kick', 'Snare', 'Tom', 'Floor Tom', 'Hi-Hat', '', 'James Talkback', '',
  'Guitar Amp', 'Bass Amp or DI', 'Acoustic DI', '', 'John (Guit) Vox', 'Mike (Bass) Vox', 'James (Drum) Vox', 'Chad (Star) Vox',
];
const inputListRows = Array.from({ length: 8 }, (_, r) => [r, r + 8]);

const Tech = () => {
  const handleOpen = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDownload = (url, name) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="Tech">
      <div className="productionSection">
        <h6>Production</h6>
        <p>Venue or band-supplied production, including sound and lighting options tailored to your event.</p>
        <p>Signage for all size stages, including fun imagery and videos that add distinct personality to the live experience.</p>
      </div>
      <div className="stagePlotFull">
        <h6>Full Band Stage Plot</h6>
        <img className='stagePlotImage' src={fullBandStagePlot} alt="stage_plot_full_band" onClick={() => handleOpen(fullBandStagePlot)}/>
      </div>
      <div className="inputListSection">
        <h6>Chad Edwards Band Input List</h6>
        <button className="printBtn" onClick={() => window.print()}>Print</button>
        <table className="inputList">
          <tbody>
            { inputListRows.map((cols, r) => (
              <tr key={r}>
                { cols.map((idx) => (
                  <React.Fragment key={idx}>
                    <th scope="row">{idx + 1}</th>
                    <td>{inputChannels[idx]}</td>
                  </React.Fragment>
                )) }
              </tr>
            )) }
          </tbody>
        </table>
      </div>
      <div className="pressKitSection">
        <h6>Press Kit</h6>
        <p>Download our full 2027 Electronic Press Kit, including bios, photos and booking info.</p>
        <button className="printBtn" onClick={() => handleDownload(epkPdf, 'chad-edwards-band-2027-epk.pdf')}>Download EPK (PDF)</button>
      </div>
      <div className="epkSection">
        <h6>Logos, Images, &amp; Posters</h6>
        <div>Click to download</div>
        <div className="epkGrid">
          { epkImages.map(({ name, url }) => (
            <div className="epkItem" key={name}>
              <img className="epkThumb" src={url} alt={name} onClick={() => handleDownload(url, name)} />
            </div>
          )) }
        </div>
      </div>
    </div>
  );
}

export default Tech;
