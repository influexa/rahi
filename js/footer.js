// Footer Component
document.addEventListener('DOMContentLoaded', function() {
  const footerHTML = `
    <style>
      @keyframes slideUpFade {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      
      @keyframes expandLine {
        from {
          width: 0;
          opacity: 0;
        }
        to {
          width: 100%;
          opacity: 1;
        }
      }
      
      .footer-animated {
        animation: slideUpFade 0.8s ease-out;
      }
      
      .footer-divider {
        width: 350px;
        max-width: 90%;
        height: 2px;
        background: linear-gradient(90deg, transparent, #17274A, transparent);
        margin: 20px auto;
        animation: expandLine 0.8s ease-out 0.5s both;
      }
      
      .credit-text {
        animation: slideUpFade 1s ease-out 0.8s both;
      }
      
      .techy-link {
        display: inline-block;
        animation: pulse 2s ease-in-out infinite;
      }
    </style>
    <footer style="background-color: #FFD700; padding: 50px 0 20px 0; text-align: center; color: #17274A;" class="footer-animated">
      <div class="container">
        <p style="margin-bottom: 0; font-size: 16px; font-weight: 500;">&copy; 2026 Rahi Travel Agency. All rights reserved.</p>
        <div class="footer-divider"></div>
        <p style="margin: 0; font-size: 14px;" class="credit-text">
          Crafted with passion by 
          <a href="https://techysankalp.netlify.app/" 
             target="_blank" 
             rel="noopener noreferrer" 
             class="techy-link"
             style="color: #DC143C; text-decoration: none; font-weight: 700; transition: all 0.3s ease; text-shadow: 0 2px 4px rgba(0,0,0,0.1);"
             onmouseover="this.style.color='#8B0000'; this.style.textShadow='0 4px 8px rgba(0,0,0,0.2)'; this.style.transform='scale(1.1)'"
             onmouseout="this.style.color='#DC143C'; this.style.textShadow='0 2px 4px rgba(0,0,0,0.1)'; this.style.transform='scale(1)'">
            TechySankalp
          </a>
        </p>
      </div>
    </footer>
  `;
  
  const footerElement = document.getElementById('footer');
  if (footerElement) {
    footerElement.innerHTML = footerHTML;
  }
});
