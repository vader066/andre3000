import React from 'react';
import Image from 'next/image';

import instagram from '../../public/white-svg/icons8-instagram.svg'
import twitter from '../../public/white-svg/icons8-twitterx.svg'
import linkedin from '../../public/white-svg/icons8-linkedin.svg'
import pinterest from '../../public/white-svg/icons8-pinterest.svg'

function Icon (props){
    const svg = props.svg
    const link = props.link
  
    return(
      <li className='icon'>
          <a href={link} className='icon'>
                <div className='link-icon'>
                    <Image 
                      height={30} width={30}
                      src={svg} alt='icon'
                      className='svg-icon'
                      />
  
                </div>
          </a>
      </li>
    );
  
}

export function Footer() {
    return ( 
        <>
            <div className = "footer" >
                <div className="footerupper"></div>
                <div className="separator"></div>
                <div className="footerlower">
                    <div className="socials">
                        <ul className="socials-icons">
                            <Icon svg={instagram} link="#"/>
                            <Icon svg={pinterest} link="#"/>
                            <Icon svg={twitter} link="#"/>
                            <Icon svg={linkedin} link="#"/>
                        </ul>
                    </div>
                    <div className="logo">
                        <p className='text'>
                            ANDRE3000'S GALLERY
                        </p>
                        
                    </div>
                    <div className="links">
                        <div className="linkbox">
                            <a href="#" className='l1'>About</a>
                            <a href="#" className='l1'>Made By Vader</a>

                        </div>
                    </div>
                </div>

            </div>
        </>
     );
}
