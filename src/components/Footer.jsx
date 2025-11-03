import { faFacebook, faGithub, faInstagram, faLinkedin, faSquareTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faPhone, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <>
      <footer className='bg-violet-800 p-5 mt-20 '>
        <div className='grid grid-cols-4'>
          {/* daily cart section1 */}
          <div>
            <h2 className='text-2xl font-bold text-white mb-2'> <FontAwesomeIcon icon={faTruckFast} />  Daily Cart</h2>
            <p className='font-medium text-white'>Designed and built with all the love in the world by <br /> the Luminar team with the help of our <br />contributors.</p>
            <p className='font-semibold text-white mt-2'>Code licensed Luminar,docs CC BY 3.0. <br />Currently v5.3.2</p>
          </div>
          {/* links section 2 */}

          <div className='ms-35'>
            <h2 className='text-2xl font-bold text-white mb-2'>Links</h2>
            <ul className='font-medium text-white pt-1'>
              <li><Link to={"/"}>Home Page</Link></li>
              <li><Link to={"/wishlist"}>Wishlist Page</Link></li>
              <li><Link to={"/cart"}>Cart Page</Link></li>
            </ul>
          </div>
          <div className='ms-35'>
            <h2 className='text-2xl font-bold text-white mb-2'>Guides</h2>
            <ul className='text-white font-medium'>
              <li>React</li>
              <li>React Bootstrap</li>
              <li>React Router</li>
            </ul>
          </div>
            <div className='ms-35'>
            <h2 className="text-2xl font-bold text-white mb-3">Contact Us</h2>

            <div className='flex items-center '>
              <input
                type="text"
                placeholder="Enter your email here   →"
                className=" font-semibold text-white text-xl "
              />
            </div>
            <div className='flex gap-5 text-xl text-white mt-2'>
              <p><FontAwesomeIcon icon={faSquareTwitter} /></p>
              <p><FontAwesomeIcon icon={faInstagram} /></p>
              <p><FontAwesomeIcon icon={faFacebook} /></p>
              <p><FontAwesomeIcon icon={faLinkedin} /></p>
              <p><FontAwesomeIcon icon={faGithub} /></p>
              <p><FontAwesomeIcon icon={faPhone} /></p>

            </div>
          </div>


        </div>
        <div className="text-center text-white  pt-5">
        Copyright © May 2025 Batch, Daily Cart. Built with React Redux.
      </div>
    </footer >
    </>
  )
}

export default Footer
