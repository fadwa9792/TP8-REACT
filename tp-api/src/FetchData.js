import { useState } from 'react';

function FetchData() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);  
  const [error, setError] = useState(null);

  const fetchPosts = () => {
    setLoading(true);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Erreur réseau');
        }
        return response.json();
      })
      .then((data) => setPosts(data.slice(0, 5))) 
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <h2>Articles avec fetch()</h2>

      <button onClick={fetchPosts}>Recharger</button>

     
      {posts.length === 0 && !loading && (
        <p>Clique sur "Recharger" pour voir les articles</p>
      )}

      {loading && <p>Chargement en cours...</p>}
      {error && <p>Erreur : {error}</p>}

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default FetchData;