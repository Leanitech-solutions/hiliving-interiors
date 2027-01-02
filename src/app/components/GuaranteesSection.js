import Image from "next/image";

export default function GuaranteesSection() {
  const items = [
    {
      title: "On-Time Delivery",
      icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790017/hiliving/images/figma/guarantee-clock.png",
    },
    {
      title: "Quality Assurance",
      icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790018/hiliving/images/figma/guarantee-shield.png",
    },
    {
      title: "No Hidden Costs",
      icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790018/hiliving/images/figma/guarantee-wallet.png",
    },
    {
      title: "Dedicated Support",
      icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790017/hiliving/images/figma/guarantee-handshake.png",
    },
    {
      title: "Customized Designs",
      icon: "https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790017/hiliving/images/figma/guarantee-pen.png",
    },
  ];

  return (
    <section className="figma-guarantees-strip" id="guarantees">
      <div className="figma-guarantees-flex">
        {items.map((g, idx) => (
          <div key={idx} className="figma-guarantee-col" id={`guarantee-${idx}`}>
            <div className="figma-guarantee-icon-box">
              <Image
                src={g.icon}
                alt={g.title}
                width={66}
                height={66}
                style={{ width: "54px", height: "54px", objectFit: "contain" }}
              />
            </div>
            <span className="figma-guarantee-title">{g.title}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
