import Image from "next/image";
import Link from "next/link";

const AddBanner = () => {
  const addContent = [
    {
      id: 1,
      img: "/img/backgrounds/yash.jpeg",
      title: (
        <>
          
          <br /> Your Trip yash
        </>
      ),
      meta: "",
      routerPath: "/",
      delayAnimation: "100",
    },
    {
      id: 2,
      img: "/img/backgrounds/som.jpeg",
      title: (
        <>
          Let Your Curiosity
          <br />
          Do The Booking som
        </>
      ),
      meta: "",
      routerPath: "/",
      delayAnimation: "200",
    },
    {
      id: 3,
      img: "/img/backgrounds/ashish.jpeg",
      title: "Up to 80% Discount ashish!",
      meta: "Enjoy Summer Deals jishan aksh bhai",
      routerPath: "/",
      delayAnimation: "300",
    },
  ];

  return (
    <>
      {addContent.map((item) => (
        <div
          key={item.id}
          className="col-lg-4 col-sm-6"
          data-aos="fade"
          data-aos-delay={item.delayAnimation}
        >
          <div className="ctaCard -type-1 rounded-4 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            {/* Image Section */}
            <div className="ctaCard__image ratio ratio-41:45">
              <Image
                width={410}
                height={455}
                className="img-ratio object-cover"
                src={item.img}
                alt="banner image"
              />
            </div>

            {/* Content Section */}
            <div className="ctaCard__content py-50 px-50 lg:py-30 lg:px-30">
              {item.meta && (
                <div className="text-15 fw-500 text-white mb-10">
                  {item.meta}
                </div>
              )}

              <h4 className="text-30 lg:text-24 text-white">{item.title}</h4>

              <div className="d-inline-block mt-30">
                <Link
                  href={item.routerPath}
                  className="button px-48 py-15 -blue-1 -min-180 bg-white text-dark-1"
                >
                  jishan
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default AddBanner;
