"use client"
import React from 'react'
import Image from 'next/image'


export default function Posts(props){


    return(
        <div className='post'>

            <Image
              width={200}
              height={200}
              src={props.img}
              alt="post"
            />
        </div>
    );
  }