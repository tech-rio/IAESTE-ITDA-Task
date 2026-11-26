export interface DepartmentResponsibility {
  title: string;
  items: string[];
}

export interface Department {
  id: string;
  number: string;
  name: string;
  shortName: string;
  focusTag: string;
  shortDescription: string;
  expandedIntro: string;
  responsibilities: DepartmentResponsibility[];
  contribution: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
}

export const DEPARTMENTS: Department[] = [
  {
    id: "hr",
    number: "01",
    name: "Human Resources (HR)",
    shortName: "HR",
    focusTag: "People, Recruitment & Culture",
    shortDescription:
      "Building a motivated, well-supported and recognised IAESTE family.",
    expandedIntro:
      "The Human Resources department focuses on the people who make IAESTE LC JECRC function. From welcoming new members to supporting their development, HR works towards creating an engaged, collaborative and well-organised committee.",
    responsibilities: [
      {
        title: "Recruitment & Selection",
        items: [
          "Coordinate membership and committee recruitment activities.",
          "Help identify students interested in contributing to IAESTE.",
          "Support selection and departmental onboarding processes.",
        ],
      },
      {
        title: "Member Onboarding",
        items: [
          "Introduce new members to IAESTE, its mission and organisational structure.",
          "Help members understand their responsibilities and departmental roles.",
          "Make the transition into the committee smooth.",
        ],
      },
      {
        title: "Training & Development",
        items: [
          "Organise internal training and knowledge-sharing sessions.",
          "Encourage members to develop communication, teamwork and leadership skills.",
          "Support continuous learning within the committee.",
        ],
      },
      {
        title: "Member Engagement",
        items: [
          "Organise interactive activities and internal engagement initiatives.",
          "Encourage collaboration between departments.",
          "Promote a positive and supportive working environment.",
        ],
      },
      {
        title: "Internal Coordination",
        items: [
          "Support communication between members and departmental teams.",
          "Help maintain organisational discipline and effective collaboration.",
          "Contribute to committee quality management.",
        ],
      },
    ],
    contribution:
      "HR ensures that IAESTE's international mission is supported by a capable, motivated and connected student community.",
    image: "/images/departments/hr-induction.avif",
    imageAlt: "IAESTE LC JECRC member induction and collaborative team session",
    imageCaption: "Committee onboarding and collaborative induction activities",
  },
  {
    id: "it-da",
    number: "02",
    name: "Information Technology & Data Analytics (IT-DA)",
    shortName: "IT-DA",
    focusTag: "Platforms, Records & Analytics",
    shortDescription:
      "Powering IAESTE's digital infrastructure and data-driven decisions.",
    expandedIntro:
      "The IT & Data Analytics department manages the technological foundation of IAESTE LC JECRC. It supports the organisation through digital platforms, website development, technical infrastructure, data management and technology-driven improvements.",
    responsibilities: [
      {
        title: "Website Development & Maintenance",
        items: [
          "Develop and maintain the IAESTE LC JECRC website.",
          "Improve website usability, performance and accessibility.",
          "Maintain the organisation's digital presence.",
        ],
      },
      {
        title: "Digital Infrastructure",
        items: [
          "Support the digital tools and platforms used by the committee.",
          "Maintain and improve internal technical systems.",
          "Assist members with technical requirements.",
        ],
      },
      {
        title: "Database Management",
        items: [
          "Develop and maintain structured digital records.",
          "Improve data organisation and accessibility.",
          "Support secure and efficient information management.",
        ],
      },
      {
        title: "Data Analytics",
        items: [
          "Organise and analyse relevant organisational data.",
          "Help generate useful insights from available records.",
          "Support data-driven planning and decision-making.",
        ],
      },
      {
        title: "Automation & Innovation",
        items: [
          "Identify opportunities to automate repetitive administrative work.",
          "Explore useful technologies to improve internal workflows.",
          "Introduce practical digital solutions.",
        ],
      },
    ],
    contribution:
      "IT-DA makes IAESTE more efficient through technology, reliable information systems and smarter digital processes.",
    image: "/images/editorial/home3.avif",
    imageAlt: "Students collaborating on digital systems and technical projects at JECRC University",
    imageCaption: "Digital infrastructure, web platforms, and technical operations",
  },
  {
    id: "incoming-exchange",
    number: "03",
    name: "Incoming Exchange",
    shortName: "Incoming",
    focusTag: "Reception, Hosting & Cultural Integration",
    shortDescription:
      "Welcoming international interns and curating their complete experience.",
    expandedIntro:
      "The Incoming Exchange department helps international trainees experience life at JECRC University and in Jaipur. It coordinates important arrangements before and during their stay, ensuring that incoming interns receive the necessary assistance to settle into their new environment.",
    responsibilities: [
      {
        title: "Pre-Arrival Coordination",
        items: [
          "Communicate with incoming trainees regarding their arrival.",
          "Share relevant information about the university and local environment.",
          "Coordinate necessary pre-arrival requirements.",
        ],
      },
      {
        title: "Documentation & Formalities",
        items: [
          "Assist with required internship-related documentation.",
          "Coordinate information and formalities with relevant stakeholders.",
          "Help trainees understand the necessary procedures.",
        ],
      },
      {
        title: "Accommodation Assistance",
        items: [
          "Coordinate suitable accommodation arrangements.",
          "Help trainees understand their available living arrangements.",
          "Provide guidance for settling into Jaipur.",
        ],
      },
      {
        title: "Arrival & Orientation",
        items: [
          "Assist with arrival coordination.",
          "Introduce interns to the university and local surroundings.",
          "Help them become comfortable in a new environment.",
        ],
      },
      {
        title: "Cultural Exchange & Local Experiences",
        items: [
          "Coordinate cultural activities and local experiences.",
          "Help international trainees explore Jaipur and its surroundings.",
          "Encourage interaction between incoming interns and local students.",
        ],
      },
      {
        title: "Trainee Support",
        items: [
          "Act as a point of coordination during the internship.",
          "Help address relevant concerns.",
          "Coordinate with the appropriate committee members regarding trainee support.",
        ],
      },
    ],
    contribution:
      "Incoming Exchange turns an international internship into a complete experience of professional learning, cultural exchange and life in India.",
    image: "/images/editorial/orientation-1.avif",
    imageAlt: "International exchange orientation session hosted at JECRC University",
    imageCaption: "Orientation and welcoming of international interns in Jaipur",
  },
  {
    id: "outgoing-exchange",
    number: "04",
    name: "Outgoing Exchange",
    shortName: "Outgoing",
    focusTag: "Global Placements & Student Guidance",
    shortDescription:
      "Guiding LC JECRC students towards international internships worldwide.",
    expandedIntro:
      "The Outgoing Exchange department works with students interested in gaining international professional experience. It helps students understand available internship opportunities and navigate the exchange process, from exploring offers to preparing for their international journey.",
    responsibilities: [
      {
        title: "Opportunity Awareness",
        items: [
          "Inform students about available international internship opportunities.",
          "Help students understand different internship offers.",
          "Communicate relevant opportunity information.",
        ],
      },
      {
        title: "Application Guidance",
        items: [
          "Guide interested students through the application process.",
          "Explain relevant application requirements.",
          "Help students understand the information required for applications.",
        ],
      },
      {
        title: "Offer Understanding & Matching",
        items: [
          "Help students explore opportunities relevant to their academic background and interests.",
          "Assist with understanding internship descriptions and requirements.",
          "Coordinate with relevant departments during the application process.",
        ],
      },
      {
        title: "Selection Coordination",
        items: [
          "Support communication related to applications and selections.",
          "Coordinate relevant information with the appropriate IAESTE representatives.",
          "Help students understand subsequent steps.",
        ],
      },
      {
        title: "Pre-Departure Guidance",
        items: [
          "Share relevant information before students travel abroad.",
          "Help students prepare for their international experience.",
          "Coordinate with other relevant teams when assistance is required.",
        ],
      },
    ],
    contribution:
      "Outgoing Exchange helps transform international internship opportunities into real professional experiences for JECRC students.",
    image: "/images/departments/outgoing-felicitation.avif",
    imageAlt: "JECRC University students recognised for international exchange milestones",
    imageCaption: "Preparing and celebrating JECRC students heading abroad",
  },
  {
    id: "administration",
    number: "05",
    name: "Administration",
    shortName: "Admin",
    focusTag: "Offers, Records & Operations",
    shortDescription:
      "Keeping offers, records and processes accurate, compliant and on-time.",
    expandedIntro:
      "The Administration department supports the operational foundation of IAESTE LC JECRC. It maintains important organisational records, coordinates documentation and helps ensure that administrative processes run efficiently.",
    responsibilities: [
      {
        title: "Offer Management",
        items: [
          "Maintain records of internship offers received through relevant exchange channels.",
          "Organise offer-related information.",
          "Help identify suitable candidates for available opportunities in coordination with relevant teams.",
        ],
      },
      {
        title: "Database & Record Management",
        items: [
          "Maintain important organisational databases.",
          "Organise membership and offer records.",
          "Keep relevant information accurate and accessible to authorised committee members.",
        ],
      },
      {
        title: "Documentation",
        items: [
          "Coordinate administrative documentation.",
          "Maintain relevant records of organisational activities.",
          "Support documentation requirements throughout exchange operations.",
        ],
      },
      {
        title: "Operational Coordination",
        items: [
          "Help coordinate administrative workflows.",
          "Support the resolution and tracking of relevant offer-related issues.",
          "Coordinate logistics where required.",
        ],
      },
      {
        title: "Membership Administration",
        items: [
          "Support membership-related administrative processes.",
          "Assist with outstation membership drives.",
          "Maintain relevant membership records.",
        ],
      },
    ],
    contribution:
      "Administration provides the structure, accuracy and operational coordination that allow IAESTE's activities to run smoothly.",
    image: "/images/departments/admin-ops.avif",
    imageAlt: "IAESTE LC JECRC committee members managing administrative workflows and records",
    imageCaption: "Exchange documentation, offer records, and committee operations",
  },
  {
    id: "pr",
    number: "06",
    name: "Public Relations (PR)",
    shortName: "PR",
    focusTag: "Storytelling, Media & Outreach",
    shortDescription:
      "Telling IAESTE's story through campaigns, content and design.",
    expandedIntro:
      "The Public Relations department shapes how IAESTE LC JECRC communicates with students, the university community and the wider public. Through strategic communication, creative content and publicity, PR helps build awareness and strengthen the organisation's identity.",
    responsibilities: [
      {
        title: "Brand Communication",
        items: [
          "Maintain consistency in the organisation's public communication.",
          "Communicate IAESTE's mission, activities and opportunities.",
          "Help establish a recognisable organisational identity.",
        ],
      },
      {
        title: "Social Media Management",
        items: [
          "Manage and coordinate social media communication.",
          "Publish relevant updates and organisational announcements.",
          "Maintain consistency across digital platforms.",
        ],
      },
      {
        title: "Content Creation",
        items: [
          "Develop captions, articles, promotional copy and campaign content.",
          "Communicate internship experiences and organisational achievements.",
          "Present information in an engaging and understandable manner.",
        ],
      },
      {
        title: "Creative & Visual Communication",
        items: [
          "Coordinate creative campaigns and visual content.",
          "Support the design of posters, promotional material and digital creatives.",
          "Maintain consistency in visual communication.",
        ],
      },
      {
        title: "Event Publicity",
        items: [
          "Promote IAESTE events, workshops and activities.",
          "Coordinate publicity before, during and after events.",
          "Help increase student awareness and participation.",
        ],
      },
      {
        title: "Public Outreach",
        items: [
          "Communicate with relevant audiences.",
          "Strengthen the organisation's public presence.",
          "Help communicate the value of international exchange.",
        ],
      },
    ],
    contribution:
      "PR gives IAESTE its public voice, ensuring that its opportunities, stories and achievements reach the right audience.",
    image: "/images/editorial/home5.avif",
    imageAlt: "IAESTE LC JECRC community event and campus outreach showcase",
    imageCaption: "Campaigns, campus publicity, and storytelling across platforms",
  },
  {
    id: "cra",
    number: "07",
    name: "Corporate Relations & Alumni (CRA)",
    shortName: "CRA",
    focusTag: "Employers, Partnerships & Alumni",
    shortDescription:
      "Building bridges between students, alumni and the corporate world.",
    expandedIntro:
      "The Corporate Relations & Alumni department builds and maintains relationships that strengthen IAESTE LC JECRC's professional network. It works towards connecting the organisation with employers, corporate partners, potential sponsors and alumni.",
    responsibilities: [
      {
        title: "Corporate Outreach",
        items: [
          "Identify and approach potential corporate partners.",
          "Build professional relationships with organisations and employers.",
          "Communicate the benefits of engaging with IAESTE.",
        ],
      },
      {
        title: "Employer Relations",
        items: [
          "Maintain communication with existing and prospective employers.",
          "Understand relevant organisational and internship requirements.",
          "Strengthen long-term professional relationships.",
        ],
      },
      {
        title: "Internship Offer Generation",
        items: [
          "Explore opportunities for employers to host IAESTE trainees.",
          "Explain the IAESTE exchange programme to potential employers.",
          "Coordinate with relevant teams during the offer-generation process.",
        ],
      },
      {
        title: "Partnerships & Sponsorships",
        items: [
          "Explore potential institutional and corporate partnerships.",
          "Build relationships with potential sponsors.",
          "Support initiatives that strengthen the organisation's network.",
        ],
      },
      {
        title: "Alumni Engagement",
        items: [
          "Maintain connections with former IAESTE LC JECRC members.",
          "Encourage alumni participation and interaction.",
          "Create opportunities for knowledge-sharing and mentorship.",
        ],
      },
      {
        title: "Professional Networking",
        items: [
          "Connect students, alumni and corporate representatives.",
          "Strengthen relationships between the academic and professional communities.",
          "Support the development of a wider professional network.",
        ],
      },
    ],
    contribution:
      "CRA connects IAESTE's student community with the professional world, helping create relationships that support international opportunities and long-term growth.",
    image: "/images/departments/cra-dinner.avif",
    imageAlt: "Formal IAESTE LC JECRC dinner and networking gathering with guests and alumni",
    imageCaption: "Employer partnerships, formal engagements, and alumni fellowship",
  },
];
