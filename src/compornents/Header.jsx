import React from 'react'


const headerNav = [
  {
    title: "Intro",
    url: "/",
  },
  {
    title: "Site",
    url: "/",
  },
  {
    title: "Skill",
    url: "/",
  },
  {
    title: "Portfolio",
    url: "/",
  },
  {
    title: "Contact",
    url: "/",
  },
]



const Header = () => {
  return (
    <header id='header' role="banner">
      <div className='header_inner'>
        <h1 className='header_log'>
          <a href="/">
            portofolio <em>react.js</em>
          </a>
        </h1>
        <nav className='header_nav'>
          <ul>
            {
              headerNav.map((nav, key) => (
                <li key={key}><a href={nav.url}>{nav.title}</a></li>
              ))
              // headerNav.map((nav,key)=>())
                // 반복되는 테그
                // <li key ={key}></li>
            }

            

            {/* <li><a href="/">Intro</a></li>
              <li><a href="/">Site</a></li>
              <li><a href="/">Skill</a></li>
              <li><a href="/">Port</a></li>
              <li><a href="/">Contact</a></li> */}
          </ul>
        </nav>
        <nav className='header_nav_m show'>
          <span>

          </span>
        </nav>
      </div>
    </header>
  )
}

export default Header