import AlertButton from './components/AlertButton';

function Toolbar() {
  return (
    <div className="toolbar" style={{ display: 'flex', gap: '10px', padding: '20px' }}>
      {/* Button 1: The Play Button */}
      <AlertButton message="Playing the movie now...">
        Play Movie
      </AlertButton>

      {/* Button 2: The Upload Button */}
      <AlertButton message="Uploading your files to the cloud...">
        Upload Image
      </AlertButton>

      {/* Button 3: A custom extra button */}
      <AlertButton message="Settings updated successfully!">
        Save Settings
      </AlertButton>
    </div>
  );
}

export default Toolbar;