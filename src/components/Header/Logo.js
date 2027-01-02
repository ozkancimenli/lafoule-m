import Image from 'next/image';
import Link from 'next/link';
import logoImg from '../../../public/logo.png';

const Logo = () => {
  return (
    <Link
      href='/'
      className='group flex items-center gap-3 text-[#F4F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FFCE28] focus-visible:outline-offset-4'
    >
      <div className='relative w-9 h-9 rounded-lg overflow-hidden border border-white/15 bg-[#0E1016] shrink-0 transition-colors group-hover:border-[#F5B800]/60'>
        <Image
          src={logoImg}
          alt=''
          className='w-full h-full object-cover'
          sizes='36px'
        />
      </div>
      <div className='flex flex-col'>
        <span className='font-display font-bold text-xl tracking-wider uppercase leading-none text-[#F4F5F7]'>
          Ozkan Cimenli
        </span>
        <span className='hidden sm:block font-mono text-[10px] tracking-[0.22em] uppercase text-[#96A0B5] mt-1'>
          Creator &amp; Developer
        </span>
      </div>
    </Link>
  );
};

export default Logo;
