"use client"

import Image from 'next/image';
import github from '../../public/svg/github.svg';
import twitter from '../../public/svg/twitter.svg';
import discord from '../../public/svg/discord.svg';
import linkedin from '../../public/svg/linkedin.svg';
import stackoverflow from '../../public/svg/stack-overflow.svg';
import theme from '../../public/svg/palette-solid.svg';
import Logo from '../../public/svg/brain-solid.svg'

import React from 'react';
// import { motion } from 'framer-motion';
// import { M_PLUS_1 } from 'next/font/google';

function NavLogo(props){
  const text = props.text

  const showImage = false;

  return(
    <li className='nav-logo'>
      {showImage && <Image src={Logo} width={40} height={40} alt='Logo' className='nav-logo-image' 
      />}
      {text}


    </li>
  );
}
 

function NavItem(props){
  const showImage = false;
  const name = props.name
  const image = props.image
  const link = props.link

  return(
    <li className='nav-item'>
        <a href={link} className='nav-link'>
            { showImage &&
              <div className='link-icon'>
                  <Image 
                    height={30} width={30}
                    src={image} alt={'icon'}
                    className='nav-image'
                    />

              </div>
            }

          <div className='link-text'>
            <span className='link-text'>{name}</span>
          </div>
        </a>
    </li>

  )

}


export function NavBar(){
  return(
    <>
    
      <nav className='navbar'>
        <ul className='navbar-nav'>
          <NavLogo text="Andre3000's Gallery"/>
          <NavItem image={github} name="HOME" link="/"/>
          <NavItem image={discord} name="CONTACTS" link="contacts"/>
          <NavItem image={stackoverflow} name="UPDATES" link="updates" />
          <NavItem image={linkedin} name="QUOTES" link="quotes"/>
          <NavItem image={theme} name="ABOUT" link="about"/>
          
        </ul>

      </nav>
    </>
  );
};
