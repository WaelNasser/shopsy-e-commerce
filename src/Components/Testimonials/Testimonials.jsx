import { useEffect, useRef } from "react";
import SliderPkg from "react-slick";

const Slider = SliderPkg.default ?? SliderPkg;

const TestimonialsData = [
  {
    id: 1,
    name: "John Doe",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/101/101",
  },
  {
    id: 2,
    name: "Jane Smith",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/102/102",
  },
  {
    id: 3,
    name: "Alice Johnson",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/103/103",
  },
  {
    id: 4,
    name: "Bob Brown",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/104/104",
  },
  {
    id: 5,
    name: "Charlie Davis",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/105/105",
  },
  {
    id: 6,
    name: "Eve Martinez",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Non atque possimus maxime cum reiciendis culpa amet fuga ad!",
    img: "https://picsum.photos/106/106",
  },
];

const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  cssEase: "linear",
  pauseOnHover: true,
  pauseOnFocus: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
const Testimonials = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    window.dispatchEvent(new Event("resize"));
  }, []);

  return (
    <div className="dark:bg-gray-900 w-full">
      <div className="container mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10 max-w-150 mx-auto">
          <p data-aos="fade-up" className="text-small text-primary">
            What Our Customers Say About Us
          </p>
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl font-bold dark:text-white">
            Testimonials
          </h1>
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-xs text-gray-400">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non atque
            possimus maxime cum reiciendis culpa amet fuga ad!
          </p>
        </div>
        {/* Testimonials Cards Section */}
        <div data-aos="zoom-in">
          <Slider ref={sliderRef} className="testimonials-slider" {...settings}>
            {TestimonialsData.map((testimonial) => (
              <div key={testimonial.id} className="p-4">
                <div className="bg-primary/20 dark:bg-gray-800 rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between">
                    <img
                      src={testimonial.img}
                      alt={testimonial.name}
                      className="w-20 h-20 rounded-full mb-4"
                    />
                    <span className="text-[100px] text-gray-600 dark:text-gray-400">
                      <sup>,,</sup>
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-left">
                    {testimonial.text}
                  </p>
                  <h3 className="text-lg font-semibold text-left dark:text-white">
                    {testimonial.name}
                  </h3>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
