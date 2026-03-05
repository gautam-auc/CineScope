import React from 'react';
import './Footer.css';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Logo and About */}
                <div className="footer-section about">
                    <h2 className="footer-logo">🎬 CineStream</h2>
                    <p>Your go-to destination for the latest and greatest in cinema. Stream anytime, anywhere.</p>
                </div>

                {/* Quick Links */}
                <div className="footer-section links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Movies</a></li>
                        <li><a href="#">Genres</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div className="footer-section social">
                    <h4>Follow Us</h4>
                    <div className="social-icons">
                        <a href="#"><i className="fab fa-facebook-f">Facebook</i></a>
                        <a href="#"><i className="fab fa-twitter">Twitter</i></a>
                        <a href="#"><i className="fab fa-instagram">Instagram</i></a>
                        <a href="#"><i className="fab fa-youtube">YouTube</i></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                &copy; {new Date().getFullYear()} CineStream. All rights reserved.
            </div>
        </footer>
    );
}