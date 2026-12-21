import {headerLogo} from '../assets/images'
import {hamburger} from '../assets/icons'
import {navLinks} from '../constants'
const Nav = () => {
  return (
    <header className="padding-x 
    py-8 absolute z-10 w-full">
        <nav className="flex justify-between items-center max-container">

          <a href="/"><img src={headerLogo} alt="LOGO"/></a>             
          <ul className="flex-1 flex justify-center items-center gap-16 max-lg:hidden">
            {navLinks.map((item)=>(
                <li key={item.label}>
                    <a href={item.href}
                        className="font-montserrat leading-normal text-lg text-slate-gray">
                       {item.label}     
                    </a>

                </li>
            ))}
          </ul>
          {/* Mobile navigation uses native outside-click and Escape dismissal. */}
          <button type="button" aria-label="Open navigation" popoverTarget="shop-menu"
            className="p-2 lg:hidden">
            <img src={hamburger} alt="" width={25} height={25}/>
          </button>
          <nav popover="auto" id="shop-menu" aria-label="Mobile"
            className="fixed m-0 w-48 rounded-xl p-2 shadow-lg top-20 right-6 bg-white text-slate-gray lg:hidden">
            {navLinks.map(item => (
              <a key={item.href} href={item.href}
                className="block rounded-lg px-4 py-3 hover:bg-pale-blue"
                onClick={event => event.currentTarget.closest('[popover]').hidePopover()}>
                {item.label}
              </a>
            ))}
          </nav>
        </nav>
    </header>
  )
}

export default Nav
