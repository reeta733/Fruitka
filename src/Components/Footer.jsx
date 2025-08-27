import React from 'react'
import { NavLink } from 'react-router-dom'

 
const Footer = () => {
    return (
        <>
            <div className="footer-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="footer-box about-widget">
                <h2 className="widget-title">About us</h2>
                <p>
                  Ut enim ad minim veniam perspiciatis unde omnis iste natus
                  error sit voluptatem accusantium doloremque laudantium, totam
                  rem aperiam, eaque ipsa quae.
                </p>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-box get-in-touch">
                <h2 className="widget-title">Get in Touch</h2>
                <ul>
                  <li>34/8, East Hukupara, Gifirtok, Sadan.</li>
                  <li>support@fruitkha.com</li>
                  <li>+00 111 222 3333</li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-box pages">
                <h2 className="widget-title">Pages</h2>
                <ul>
                  <li>
                    <NavLink to="index.html">Home</NavLink>
                  </li>
                  <li>
                    <NavLink to="about.html">About</NavLink>
                  </li>
                  <li>
                    <NavLink to="services.html">Shop</NavLink>
                  </li>
                  <li>
                    <NavLink to="news.html">News</NavLink>
                  </li>
                  <li>
                    <NavLink to="contact.html">Contact</NavLink>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer-box subscribe">
                <h2 className="widget-title">Subscribe</h2>
                <p>Subscribe to our mailing list to get the latest updates.</p>
                <form action="index.html">
                  <input type="email" placeholder="Email" />
                  <button type="submit">
                    <i className="fas fa-paper-plane"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <p>
                Copyrights &copy; 2019 -{" "}
                <NavLink to="https://imransdesign.com/">Imran Hossain</NavLink>, All
                Rights Reserved.
                <br />
                Distributed By -{" "}
                <NavLink to="https://themewagon.com/">Themewagon</NavLink>
              </p>
            </div>
            <div className="col-lg-6 text-right col-md-12">
              <div className="social-icons">
                <ul>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-facebook-f"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-twitter"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-instagram"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-linkedin"></i>
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="#" target="_blank">
                      <i className="fab fa-dribbble"></i>
                    </NavLink>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

        </>)
}

export default Footer