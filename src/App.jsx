import { useState } from 'react'

import './App.css'
import Navbar from './navbar'
import Card from './card'
// import Swiper from 'swiper'
// import { SwiperSlide } from 'swiper/react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Project from './project'
import Contact from './contact02'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="nav">

        <Navbar />
      </div>



      <header id='home'>
        <div className="header">

        <div className="left01">
          <h1>Hello, I'm <samp>Badal</samp>, </h1>
          <h1>a React.js Developer</h1>
          <p>I craft beautiful, responsive, and high-performance web applications using React.js.</p>
          <div className="btn2">
            <button className='btn'>Case Studies</button>
            <button className='btn'>  Hire me</button>
          </div>

        </div>
        <div className="right01">
          <img className='img1' width={230} src="image/badal01.png" alt="my image" />
          <img className='img2' width={230} src="image/badal02.png" alt="my image" />
      

        </div>
        </div>

      </header>
      <main id='skills'>
        <h1>My Skills</h1>
        <div className="cards">
          <Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              el: '.custom-pagination'
            }}
            spaceBetween={35}
            slidesPerView={"auto"}
          >
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/html.png"  title="HTML5" p="'Experienced in build clean, well-structured, and semantic layouts for modern websites.' " /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/css.png"  title="CSS3" p="'Crafting beautiful, responsive, and pixel-perfect web designs.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/js.png"  title="Java Script" p="'Writing clean, modern ES6+ JavaScript and handling dynamic logic.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/react.png"  title="React.js" p="'Building scalable, high-performance web apps with reusable components.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/talwind.svg"  title="Tailwind CSS" p="'Designing rapid and responsive layouts using utility-first CSS classes.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/boot.png"  title="Bootstrap" p="'Building responsive, mobile-first websites quickly using pre-built components.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/python.svg"  title="Python" p="'Proficient in writing clean, efficient, and scalable code.'" /></SwiperSlide>
            <SwiperSlide style={{ width: '230px', flexShrink: 0 }}><Card imageSrc="image/MONGO.svg"  title="MongoDB" p="'Skilled in document-based data modeling, CRUD operations, and indexing.'" /></SwiperSlide>
            





          </Swiper>
          <div className="custom-pagination"></div>
        </div>
      </main>

      <div className="section" id='project'> 
        <h1>My Projects</h1>
        <p></p>
        <div className="cards">
          <Swiper
            modules={[Pagination]}
            pagination={{
              clickable: true,
              el: '.custom-p'
            }}
            spaceBetween={35}
            slidesPerView={"auto"}
          >

            <SwiperSlide style={{ width: '350px', flexShrink: 0 }}><a style={{textDecoration:'none'}} href="https://biswal-music-player.netlify.app/" target='_blank' rel='noopener noreferrer'><Project imageSrc="image/spotify.png" title="Spotify Clone" p="'A fully responsive music streaming web application mimicking Spotify's premium dark UI, featuring real-time audio playbacl controls and costom playlist.'" /></a> </SwiperSlide>
            <SwiperSlide style={{ width: '350px', flexShrink: 0 }}><a style={{textDecoration:'none'}} href="https://badal-food-zone.netlify.app/" target='_blank' rel='noopener noreferrer'><Project imageSrc="image/foodzone.png" title="Food Delivery App" p="'A vibrant and fully responsive food delivery web application featuring an interactive menu, categorized food items, and a seamless checkout UI flow.'" /></a> </SwiperSlide>
            <SwiperSlide style={{ width: '350px', flexShrink: 0 }}><a style={{textDecoration:'none'}} href="https://badalbiswal821-code.github.io/My-Streaming-Web/" target='_blank' rel='noopener noreferrer'><Project imageSrc="image/netflix.png" title="Netflix Clone" p="'A pixel-perfect Netflix landing page clone featuring a cinematic dark theme, responsive hero banners, and an interactive FAQ accordion section.'" /></a> </SwiperSlide>
            <SwiperSlide style={{ width: '350px', flexShrink: 0 }}><a style={{textDecoration:'none'}} href="https://pulsemetrics-dash.netlify.app/" target='_blank' rel='noopener noreferrer'><Project imageSrc="image/pulsemetrics.png" title="Pulsemetric-Dash" p="'A responsive healthcare dashboard fetching real-time patient vitals via an external API, featuring dynamic line charts and an intuitive client tracking UI.'" /></a> </SwiperSlide>







          </Swiper>
          <div className="custom-p"></div>
        </div>




      </div>
      <div className="container" id='contact' style={{backgroundColor:'black', height:'auto'}}>
        <Contact />
      </div>


    </>
  )
}

export default App
