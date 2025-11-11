const moodSongs = {
  happy: ["Happy Song 1", "Happy Song 2", "Happy Song 3"],
  sad: ["Sad Song 1", "Sad Song 2", "Sad Song 3"],
  chill: ["Chill Song 1", "Chill Song 2", "Chill Song 3"],
  angry: ["Angry Song 1", "Angry Song 2", "Angry Song 3"]
};

function showPlaylist(mood) {
  const list = document.getElementById('playlist');
  list.innerHTML = '';

  // Change body background color based on mood
  document.body.className = mood;

  moodSongs[mood].forEach(song => {
    const li = document.createElement('li');

    // Optional: link to YouTube
    const a = document.createElement('a');
    a.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(song)}`;
    a.target = "_blank";
    a.textContent = song;

    li.appendChild(a);
    list.appendChild(li);
  });
}
