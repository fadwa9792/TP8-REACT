import { useState } from 'react';
import axios from 'axios';

function AxiosData() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);

    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((response) => setUsers(response.data.slice(0, 5))) 
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <h2>Utilisateurs avec axios</h2>

      <button onClick={fetchUsers}>Recharger</button>

    
      {users.length === 0 && !loading && (
        <p>Clique sur "Recharger" pour voir les utilisateurs</p>
      )}

      {loading && <p>Chargement en cours...</p>}
      {error && <p>Erreur : {error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} – {user.email} – {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AxiosData;