import Image from 'next/image';
import Link from 'next/link';
import logoImg from '../../../public/logo.png';

const Logo = () => {
  return (
    <Link
      href='/'
      className='flex items-center gap-3 text-dark dark:text-light'
    >
      <Image
        src={logoImg}
        alt=''
        className='w-9 h-9 md:w-10 md:h-10 rounded-lg'
        sizes='40px'
        priority
      />
      <span className='font-bold text-lg md:text-xl'>Ozkan Cimenli</span>
    </Link>
  );
};

export default Logo;
