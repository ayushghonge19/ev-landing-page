import './Background.css';
import video1 from '../../assets/video1.mp4';
import image1 from '../../assets/image1.png';
import image2 from '../../assets/image2.png';
import image3 from '../../assets/image3.png';

const Background = ({playStatus,heroCounter}) => {
    if(playStatus){
        return (
            <video className ='background fade-in' autoPlay muted loop>
                <source src={video1} type="video/mp4" />
            </video>
        )
    }
    else if(heroCounter === 0){
        return (
            <img className='background fade-in' src={image1} alt="Background 1" />
        )
    }
    else if(heroCounter === 1){
        return (
            <img className='background fade-in' src={image2} alt="Background 2" />
        )
    }
    else{
        return (
            <img className='background fade-in' src={image3} alt="Background 3" />
        )
    }
}
export default Background;
