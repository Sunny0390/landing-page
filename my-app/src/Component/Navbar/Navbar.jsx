import React from 'react'

const NavbarMenu = [
    {
        id: 1,
        title: "Home",
        link: "/"
    },
    {
        id: 2,
        title: "Services",
        link: "#"
    },
    {
        id: 3,
        title: "About us",
        link: "#"
    },
    {
        id: 4,
        title: "Our Team",
        link: "#"
    },
    {
        id: 5,
        title: "Contact Us",
        link: "#"
    },
]

const Navbar = () => {
  return (<nav>
    <div className='container py-10 flex justify-between items-center'>
        {/* logo section*/}
        <div>
            <h1 className='font-bold text-2xl'> The Coding Journey</h1>
        </div>
         {/* menu section*/}
         <div className='hidden lg:block'>
            <ul className='flex item-center gap-3'>
                {
                    NavbarMenu.map((menu) => (
                        <li key={menu.id}>
                            <a href={menu.link} className='inline-block py-2 
                            px-3 hover:text-green-500 relative group'
                            >
                             <div className='w-2 h-2 bg-green-500 
                              mr-2 left-1/2 -translate-x-1/2 top-1/2 bottom-0 group-hover:block hidden 
                              absolute mt-2 rounded-full'></div>
                             {menu.title}
                            </a>
                        </li>
                    ))
                }
                <button className='primary-btn'>Sign In</button>
            </ul>

         </div>
          {/* mobile hambuger section*/}
          <div className='lg:hidden'>
            <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
            </svg>
          </div>
    </div>
  </nav>
    
  )
}

export default Navbar