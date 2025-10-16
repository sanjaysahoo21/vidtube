import React from 'react';
import './Video.css';
import PlayVideo from '../../Components/PlayVideo/PlayVideo.jsx';

function Video(props) {
    return (
        <div className='play-container'>
            <PlayVideo />
        </div>
    );
}

export default Video;