export interface StudentTestimonial {
  id: string;
  name: string;
  location: string;
  type: "Incoming" | "Outgoing";
  quote: string;
  image: string;
}

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: "tasuku-nagata",
    name: "Tasuku Nagata",
    location: "Japan",
    type: "Incoming",
    quote:
      "This internship started as a short summer project but turned into a great opportunity to consolidate my knowledge and work with machine learning techniques for the first time.",
    image: "/images/interns/tasuku.avif",
  },
  {
    id: "emna",
    name: "Emna",
    location: "Tunisia",
    type: "Incoming",
    quote:
      "My IAESTE journey at JECRC University, Jaipur, was transformative, blending vibrant culture with unparalleled technical learning. The friendships and connections made here feel like family.",
    image: "/images/interns/emna.avif",
  },
  {
    id: "vikram-singh",
    name: "Vikram Singh",
    location: "Jaipur, India",
    type: "Outgoing",
    quote:
      "I completed a remote IAESTE internship with IAESTE Burundi, focusing on Full Stack Web Development. This experience was truly enriching and one of the most rewarding chapters of my journey.",
    image: "/images/interns/vikram.avif",
  },
  {
    id: "homa-ramezani",
    name: "Homa Ramezani",
    location: "Iran",
    type: "Incoming",
    quote:
      "I spent about 6 weeks at JECRC University in Jaipur. Besides working on projects, I had the chance to travel to different cities in India and enjoy the beauty of this AMAZING country.",
    image: "/images/interns/homa.avif",
  },
  {
    id: "aaditya-mittal",
    name: "Aaditya Mittal",
    location: "Jaipur, India",
    type: "Outgoing",
    quote:
      "My internship at the Iran Institute of Science & Technology was an enriching experience that strengthened my academic and personal growth. I gained real research exposure and technical skills.",
    image: "/images/interns/aaditya.avif",
  },
  {
    id: "adnan-ayman",
    name: "Adnan Ayman Adnan Abutnah",
    location: "Palestine",
    type: "Incoming",
    quote:
      "India was not just a training destination for me, but a journey that changed my life. Living far from home taught me independence, patience, and the ability to face challenges with confidence.",
    image: "/images/interns/adnan.avif",
  },
];
