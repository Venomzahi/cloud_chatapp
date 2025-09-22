
import UserInfo from "./userInfo/UserInfo";
import ChatList from "./chatList/ChatList";
import "./lists.css"

const Lists = () => {
  return (
    <div className='lists'>
      <UserInfo/>
      <ChatList/>
    </div>
  )
}

export default Lists