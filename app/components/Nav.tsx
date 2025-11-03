import Link from "next/link";
import Image from "next/image";
const Nav = () => {
  return (
    <nav
      className="flex items-center justify-between p-8 md:px-8 sm:justify-center"
      aria-label="Global"
    >
      <div className="flex lg:flex-1 sm:flex-0">
        <Link href="/" className="-m-1.5 p-1.5">
          <span className="sr-only">USEA</span>
           <Image
              className="md:h-[10em] w-auto sm:h-[7em]"
              src="/usea.svg"
              alt=""
              width={356}
              height={160}
            />
        </Link>
      </div>
    </nav>
  );
}


export default Nav;