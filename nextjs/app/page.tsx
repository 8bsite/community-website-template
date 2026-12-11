import A from '@/components/sections/A';
import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Week from '@/components/sections/Week';
import Clubs from '@/components/sections/Clubs';
import Board from '@/components/sections/Board';
import Edit from '@/components/sections/Edit';
import Journal from '@/components/sections/Journal';
import Letter from '@/components/sections/Letter';
import Membership from '@/components/sections/Membership';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Week />
        <Clubs />
        <Board />
        <Edit />
        <Journal />
        <Letter />
        <Membership />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
