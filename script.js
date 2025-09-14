const milestones = [
  {
    name: "Abacus",
    year: "~3000 BC",
    description: "The abacus was one of the earliest tools for performing arithmetic operations. It used beads on rods to represent numbers and aid calculations. Merchants used it across civilizations.",
    impact: "The abacus made addition, subtraction, and multiplication faster and more accurate than mental calculations. It introduced representing numbers with symbols and became the first step toward machine-assisted computing."
  },
  {
    name: "Mechanical Calculator",
    year: "1642",
    description: "Blaise Pascal invented the mechanical calculator using gears for addition and subtraction. Gottfried Leibniz later enhanced it for multiplication and division.",
    impact: "It reduced errors and sped up calculations for mathematicians and accountants. This marked the transition from manual math to machine-assisted computation."
  },
  {
    name: "Analytical Engine",
    year: "1837",
    description: "Charles Babbage designed the Analytical Engine, a mechanical general-purpose computer. Ada Lovelace created the first algorithm for it.",
    impact: "Though never built, it introduced programmability. It inspired the architecture of modern programmable computers."
  },
  {
    name: "Punched Cards",
    year: "1890",
    description: "Herman Hollerith developed punched cards to process U.S. Census data, storing information with holes.",
    impact: "It cut census processing time from 10 years to 2. This began the era of automated data storage and retrieval."
  },
  {
    name: "ENIAC",
    year: "1945",
    description: "ENIAC was the first large-scale electronic general-purpose computer, using 17,000 vacuum tubes.",
    impact: "It executed thousands of calculations per second and proved electronic computers’ power for science and defense."
  },
  {
    name: "Transistor",
    year: "1947",
    description: "Bell Labs created the transistor, a small and efficient replacement for vacuum tubes.",
    impact: "Transistors made computers smaller, faster, cheaper, and more reliable, fueling modern electronics."
  },
  {
    name: "UNIVAC I",
    year: "1951",
    description: "The UNIVAC I was the first commercial U.S. computer, adopted by business and government.",
    impact: "It showed computers’ value beyond science, sparking their widespread business adoption."
  },
  {
    name: "Integrated Circuit",
    year: "1958",
    description: "Jack Kilby and Robert Noyce developed ICs that packed multiple transistors onto one chip.",
    impact: "ICs cut costs, increased performance, and enabled minicomputers and later microprocessors."
  },
  {
    name: "Mouse & GUI",
    year: "1968",
    description: "Douglas Engelbart demonstrated the mouse and graphical user interface, replacing text-only command lines with visual interfaces.",
    impact: "GUIs made computers accessible to everyday users, revolutionizing how we interact with technology."
  },
  {
    name: "ARPANET",
    year: "1969",
    description: "ARPANET was the first packet-switching network, precursor to today’s internet.",
    impact: "It allowed resource sharing between distant computers, paving the way for global networking."
  },
  {
    name: "Microprocessor",
    year: "1971",
    description: "Intel released the 4004, the first commercial microprocessor with CPU functions on one chip.",
    impact: "Microprocessors made computers smaller and affordable, sparking the personal computer revolution."
  },
  {
    name: "Floppy Disk",
    year: "1971",
    description: "IBM introduced the floppy disk, allowing portable data storage and software distribution.",
    impact: "It made sharing files and programs much easier, supporting the rise of personal computing."
  },
  {
    name: "Altair 8800",
    year: "1975",
    description: "The Altair 8800 was a DIY personal computer kit that ignited the home computing era.",
    impact: "It inspired software development and sparked the creation of Microsoft."
  },
  {
    name: "Apple II",
    year: "1977",
    description: "One of the first mass-market personal computers, featuring color graphics and expandability.",
    impact: "It brought computers into homes, schools, and small businesses."
  },
  {
    name: "IBM PC",
    year: "1981",
    description: "IBM released the IBM PC with an open architecture, setting industry standards.",
    impact: "It created a unified ecosystem for personal computing that lasted decades."
  },
  {
    name: "Internet (TCP/IP)",
    year: "1983",
    description: "Adoption of TCP/IP unified networks into the modern internet.",
    impact: "It allowed global interconnectivity and paved the way for the web."
  },
  {
    name: "World Wide Web",
    year: "1991",
    description: "Tim Berners-Lee invented the World Wide Web, introducing hyperlinks and browsers.",
    impact: "It made information sharing user-friendly and triggered the dot-com boom."
  },
  {
    name: "Wi-Fi",
    year: "1997",
    description: "Wireless networking standard allowing devices to connect without cables.",
    impact: "It enabled mobile computing and the rise of laptops and smartphones."
  },
  {
    name: "Smartphone",
    year: "2007",
    description: "Apple’s iPhone popularized the smartphone era with touchscreens and apps.",
    impact: "It put powerful computers in billions of pockets worldwide."
  },
  {
    name: "Cloud Computing",
    year: "2010s",
    description: "Delivery of computing power and storage as a service over the internet.",
    impact: "It enabled scalable applications, streaming, and AI services."
  }
];

function renderMilestones() {
  const container = document.querySelector(".container");
  container.innerHTML = "";
  milestones.forEach((m, i) => {
    const div = document.createElement("div");
    div.className = "milestone";
    div.innerHTML = `
      <h2>${i + 1}. ${m.name} (${m.year})</h2>
      <div class="details">
        <p><b>Description:</b> ${m.description}</p>
        <p><b>Performance Impact:</b> ${m.impact}</p>
      </div>
    `;
    container.appendChild(div);
  });
  attachToggle();
}

function attachToggle() {
  document.querySelectorAll(".milestone h2").forEach(h2 => {
    h2.addEventListener("click", () => {
      h2.parentElement.classList.toggle("active");
    });
  });
}

renderMilestones();
