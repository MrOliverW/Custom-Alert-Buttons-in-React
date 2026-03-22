// App.jsx
import Toolbar from './Toolbar'; // Check this path!

function App() {
  return (
    <div>
      <h1>My App</h1>
      <Toolbar /> {/* If this tag isn't here, the Toolbar won't appear */}
    </div>
  );
}
export default App;