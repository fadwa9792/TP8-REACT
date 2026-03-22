import FetchData from './FetchData';
import AxiosData from './AxiosData';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Dashboard API React</h1>

      <div className="card">
        <FetchData />
      </div>

      <div className="card">
        <AxiosData />
      </div>
    </div>
  );
}

export default App;