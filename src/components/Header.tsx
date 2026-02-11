import Image from "next/image"
import Link from "next/link"
import ThemeSwitcher from "./ThemeSwitcher"

function Header() {
  return (
    <div>        
        <header className="header">
          <nav>
            <div className="logo">
              <Link href="/"><Image src="vercel.svg" alt="LogoHome" 
              width={30} height={30} />
              </Link></div>
            <div className="nav links">
            <Link href="/">Home</Link>
            <Link href="/post">Post</Link>
            <Link href="/about">about</Link>
          </div>
          <ThemeSwitcher/>
          </nav>
        </header>
    </div>
  )
}

export default Header