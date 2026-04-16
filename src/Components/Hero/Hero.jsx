import Image1 from "../../assets/hero/women.png";
import Image2 from "../../assets/hero/sale.png";
import Image3 from "../../assets/hero/shopping.png";
import SliderPkg from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Slider = SliderPkg.default ?? SliderPkg;

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis vulputate lorem. New collection of the summer searson is here. Don't miss out on the amazing offers.",
  },
  {
    id: 2,
    img: Image2,
    title: "Upto 30% off on all Women's Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis vulputate lorem. New collection of the summer searson is here. Don't miss out on the amazing offers.",
  },
  {
    id: 3,
    img: Image3,
    title: "Upto 50% off on all Products Sale",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec venenatis vulputate lorem. New collection of the summer searson is here. Don't miss out on the amazing offers.",
  },
];

const settings = {
  dots: false,
  arrows: false,
  infinite: true,
  speed: 800,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  cssEase: "ease-in-out",
  pauseOnHover: false,
};

const Hero = ({ handleOrderPopup }) => {
  return (
    <div className="relative h-screen overflow-hidden min-h-137.5 sm:min-h-162.5 bg-gray-100 flex items-center justify-center dark:bg-gray-950 dark:text-white duration-200">
      {/* Background Pattern */}
      <div className="h-175 w-125 bg-primary/40 absolute -top-1/2 right-0 rounded-3xl rotate-45"></div>

      {/* Hero Section */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((item) => (
            <div key={item.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* Text Content Section */}
                <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                  <h1
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                    className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                    {item.title}
                  </h1>
                  <p
                    data-aos="fade-up"
                    data-aos-duration="500"
                    data-aos-delay="100"
                    className="text-sm">
                    {item.description}
                  </p>
                  <div
                    data-aos="fade-up"
                    data-aos-duration="500"
                    data-aos-delay="300">
                    <button
                      onClick={() => handleOrderPopup()}
                      className="bg-linear-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full cursor-pointer">
                      Order Now
                    </button>
                  </div>
                </div>
                {/* Image Section */}
                <div className="order-1 sm:order-2">
                  <div
                    data-aos="zoom-in"
                    data-aos-once="true"
                    className="relative z-10">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-75 h-75 sm:h-112.5 sm:w-112.5 sm:scale-105 lg:scale-120  object-contain mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Hero;
