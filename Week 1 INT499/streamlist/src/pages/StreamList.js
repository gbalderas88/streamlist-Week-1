/**
 * StreamList page (homepage)
 */

import React, { useState } from 'react';

function StreamList() {
  const [movie, setMovie] = useState('');

  // Handles the Add button click
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!movie.trim()) {
      // don't allow empty entries
      console.log('Empty input ignored.');
      return;
    }

    // Log the movie name to the browser console
    console.log(`Movie Added: ${movie}`);

    // Clear the input
    setMovie('');
  };

  return (
    <div>
      <h1>StreamList</h1>
      <p>Type a movie or show name and click <strong>Add</strong>:</p>

      <form onSubmit={handleSubmit} className="input-row" aria-label="Add movie form">
        <input
          type="text"
          aria-label="Movie name"
          placeholder="Enter a movie or show name"
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

    </div>
  );
}

export default StreamList;
