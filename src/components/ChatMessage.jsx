import RobotProfileImage from "../assets/robot.png"
// import UserProfileImage from "../assets/user.png"
import UserProfileImage from "../assets/profile-1.jpg"
import dayjs from "dayjs";

import './ChatMessage.css';


export function ChatMessaage({ message, sender }) {
    // console.log(UserProfileImage)
    const time = dayjs().valueOf()
    // console.log(time)
    // console.log(dayjs(time).format('h:mma'))
    return (
        <div className={sender === "user" ? "chat-message-user" : "chat-message-robot"}>
            {sender === "robot" && <img src={RobotProfileImage} className="chat-message-profile" />}
            <div className="chat-message-text">
                {message}
                <div className="time-container"><small>{dayjs(time).format('h:mma')}</small></div>
            </div>
            {sender === "user" && <img src={UserProfileImage} className="chat-message-profile" />}
        </div>
    );
}