import React from 'react'
import { NavLink } from 'react-router-dom';

const Contact = () => {
   return (
   <>
   <div className="contact">

    <div className="main">
        <div className="text">
            <h1>Contact</h1>
        </div>
        <div className="logos">
            <ul>
                <li><NavLink to='mailto:syedfareed1818@gmail.com'><img src="https://cdn-icons-png.flaticon.com/128/2965/2965306.png" alt="" /></NavLink></li>
                 <li><NavLink to='https://www.linkedin.com/feed/?trk=guest_homepage-basic_nav-header-signin'><img src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png" alt="" /></NavLink></li>
               <li><NavLink to='https://www.facebook.com/'><img src="https://cdn-icons-png.flaticon.com/128/14463/14463613.png" alt="" /></NavLink></li>
                <li><NavLink to='https://www.instagram.com/'><img src="https://cdn-icons-png.flaticon.com/128/15713/15713420.png" alt="" /></NavLink></li>
               
            </ul>
        </div>
        
    </div>

   </div>


   </>
  );
}

export default Contact