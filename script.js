async function getMovie() {
  const movie = document.getElementById("movie").value;
  const apiKey = " http://www.omdbapi.com/?i=tt3896198&apikey=ba6b2696"; // OMDb API key
  const url = `https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
      document.getElementById("result").innerHTML = `
        <h2>${data.Title} (${data.Year})</h2>
        <img src="${data.Poster}" alt="Poster" style="width:200px">
        <p><strong>Genre:</strong> ${data.Genre}</p>
        <p><strong>Plot:</strong> ${data.Plot}</p>
        <p><strong>IMDB Rating:</strong> ${data.imdbRating}</p>
      `;
    } else {
      document.getElementById("result").innerHTML = `<p>Movie not found!</p>`;
    }
  } catch (error) {
    document.getElementById("result").innerHTML = `<p>Error fetching data</p>`;
  }
}
