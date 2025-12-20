import { BsPlusCircleFill } from 'react-icons/bs';

const ContentContainer = ({ messages }) => {
    return (
        <div className='content-container'>
            <TopNavigation />
            <div className='content-list'>
                {messages.map((msg, index) => (
                    <Post
                        key={index}
                        name={msg.name}
                        timestamp={msg.timestamp}
                        text={msg.text}
                    />
                ))}
            </div>
        </div>
    );
};

const Post = ({ name, timestamp, text }) => {
    return (
        <div className='post'>
            <div className='avatar-wrapper'>
                <div className='avatar' />
            </div>
            <div className='post-content'>
                <p className='post-owner'>
                    {name}
                    <small className='timestamp'>{timestamp}</small>
                </p>
                <p className='post-text'>{text}</p>
            </div>
        </div>
    );
};

const TopNavigation = () => {
    return (
        <div className='top-navigation'>
            <h5 className='title-text'># general-chat</h5>
        </div>
    );
}

export default ContentContainer;