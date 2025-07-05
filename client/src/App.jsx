//this is the main root file which reflects the changes on ui
import { useState } from 'react';
import axios from 'axios';

const App = () => {
  const [url, setUrl] = useState('');
  const [shortId, setShortId] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/', { url });
      setShortId(res.data.id);
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <>
      <h1>Here we go for the URL shortner</h1>
      <div style={{padding:"2rem" }}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="actual_url">enter actual_url: </label>
          <input
            type="text"
            placeholder="actual_url here"
            id="actual_url"
            name="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required //validation
            size={60}
          />
       
          <div className="btn" style={{marginTop:"1rem"}}>
            <button id="btn" type='submit'>Reduce Now</button>
          </div>
           </form>
      </div>

        {shortId && (
        <div className="result" style={{ padding: "1.5rem" }}>
          <h2>Shortened URL</h2>
          <p>
            Short URL:{" "}
            <a href={`http://localhost:5000/${shortId}`} target="_blank" >
              {`http://localhost:5000/${shortId}`}
            </a>
          </p>
        </div>
        )}
    </>
  );
};

export default App;
