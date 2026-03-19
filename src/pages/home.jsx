import HeroSection from '../components/hero.jsx'
import Culinary from '../components/culinary.jsx'
import Quote from '../components/quote.jsx'
import Chiefs  from '../components/chiefs.jsx'

export default function Home(){
    return(
        <div>
                  <HeroSection/>
                  <Culinary/>
                  <Quote/>
                  <Chiefs/>
        </div>
    )
}