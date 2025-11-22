import './Hero.css';
import arrow_btn from '../../assets/arrow_btn.png';
import pause_btn from '../../assets/pause_icon.png';
import play_btn from '../../assets/play_icon.png';

const Hero = ({ setPlayStatus, heroData, heroCounter, setHeroCounter, playStatus }) => {
  return (
    <div className='hero'> 
     <div className='hero-text'>
      <p>{heroData.text1}</p>
      <p>{heroData.text2}</p>
     </div>
     <div className="hero-explore">
      <p>Explore the features</p>
      <img src={arrow_btn} alt="" />
     </div>
     <div className="hero-dot-play">
      <ul className="hero-dots">
        <li onClick={()=>setHeroCounter(0)} className={heroCounter===0?"hero-dot orange":"hero-dot"}></li>
        <li onClick={()=>setHeroCounter(1)} className={heroCounter===1?"hero-dot orange":"hero-dot"}></li>
        <li onClick={()=>setHeroCounter(2)} className={heroCounter===2?"hero-dot orange":"hero-dot"}></li>
      </ul>
      <div className="hero-play">
         <img onClick={()=>setPlayStatus(!playStatus)} src={playStatus?pause_btn:play_btn} alt="" />
         <p>See the 4k video</p>

        </div>
     </div>
    </div>
  
);}
export default Hero;