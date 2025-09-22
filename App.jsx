import Chat from "./components/chat/Chat";
import Detail from "./components/detail/Detail";
import Lists from "./components/lists/Lists";
import Login from "./components/login/Login";
import Notification from "./components/notification/Notification";
const App = () => {
  const user = true
  return (
    <div className='container'>
      {
        user ?(
          <>
            <Lists/>
            <Chat/>
            <Detail/>
          </>
        ) :(
        <Login/>
        )
      }
      <Notification/>
    </div>
  );
};

export default App