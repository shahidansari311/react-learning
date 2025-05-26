import './App.css'
import addNotification from 'react-push-notification';

function App() {

  const buttonClick = () => {
        addNotification({
            title: 'Sample',
            subtitle: 'This is a sample notification',
            message: 'Hello How are you?',
            duration: 4000,
            theme: 'darkblue',
            native: true 
        });
    };

  return (
    <div>
      <button onClick={buttonClick}>
        Click here For Notification
      </button>
    </div>
  )
}

export default App
