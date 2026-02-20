import Image from 'next/image';
import Link from 'next/link';

const Logo: React.FC = () => {
  const logoSrc = "/images/logo/logo.png";

  return (
    <Link href="/">
      <Image
        src={logoSrc}
        alt="Corpran Group"
        width={140}
        height={40}
        unoptimized
        quality={100}
        className='h-8 w-auto object-contain dark:hidden'
      />
      <Image
        src={logoSrc}
        alt="Corpran Group"
        width={140}
        height={40}
        unoptimized
        quality={100}
        className='h-8 w-auto object-contain dark:block hidden'
      />
    </Link>
  );
};

export default Logo;