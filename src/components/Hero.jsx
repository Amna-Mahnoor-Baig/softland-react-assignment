import React from 'react';

const Hero = () => {
  const backgroundImage = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAZM1J8oArLOw-eEGx7bfS1D18PWlR9i-WGQ&s';
  const backPhoneImage = 'https://bootstrapmade.com/content/demo/SoftLand/assets/img/phone_1.png';
  const frontPhoneImage = 'https://bootstrapmade.com/content/demo/SoftLand/assets/img/phone_2.png';

  return (
    <>
      <div id='home' className="hero" style={{ backgroundImage: `url(${backgroundImage})` }}>
        <div class="col-lg-8 d-flex flex-column text-center text-md-start animate__animated animate__fadeInLeft animate__slow">
            <h2>Promote Your App with SoftLand</h2>
            <p>We are team of talented designers making websites with Bootstrap</p>
            <div class="d-flex justify-content-center justify-content-md-start">
              <a href="#" class="download-btn"><span>Google Play</span></a>
              <a href="#" class="download-btn"><span>App Store</span></a>
            </div>
          </div>
        <div className="phone-container animate__animated animate__zoomIn animate__slow">
          <img src={backPhoneImage} alt="Back Phone" className="back-phone" />
          <img src={frontPhoneImage} alt="Front Phone" className="front-phone" />
        </div>
      </div>
    </>

  );
};

export default Hero

