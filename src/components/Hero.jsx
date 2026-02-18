import { Typewriter } from "react-simple-typewriter";

const Hero = () => {
  return (
    <section className="hero">
        <div className="Intro">
      <h2 class="left">Hello,it's Me</h2>
        <h1>Gayatri Sharma</h1>
         
        <h2>
      I'm a Passionate{" "}
      <span style={{ color: "purple", fontWeight: "bold" }}>
        <Typewriter
          words={[
            "Data Scientist",
            "Frontend Developer",
            "Full Stack Developer",
          ]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1500}
        />
      </span>
      </h2>
      
    
      <div className="hero-buttons">
        <a href="https://github.com/GayatriSharma2005"> <i className='bx bxl-github'></i></a>
      <a href="https://www.linkedin.com/in/gayatri-sharma-1aa336339/"><i className='bx bxl-linkedin'></i></a>
      
      <a href="#about"><button className="but"> More about Me...</button></a>
     
      </div>
   <div className="photo-wrapper">
  <div className="polygon-shape"></div>

  <img src="./Gayatri.png" alt="Gayatri Sharma" className="profile-img" />
</div>

   
   

   

      </div>
    
      
    </section>
  )
}

export default Hero
