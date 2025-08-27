import Footer from '../components/Footer';
import Banner from '../components/HomeComponents/Banner';
import MyExpertise from '../components/HomeComponents/Expertise/MyExpertise';
import Recommendations from '../components/HomeComponents/Recommendations/Recommendations';
import ClientReviews from '../components/HomeComponents/ClientReviews/ClientReviews';
import Slider from '../components/Slider/Slider';
import BoldHero from '../components/BoldHero/BoldHero';
const home = () => {
    return (
        <div className="Home-Page -z-10">
            <BoldHero></BoldHero>
            <Slider></Slider>
            <MyExpertise />
            <Footer />

        </div>
    )
}

export default home