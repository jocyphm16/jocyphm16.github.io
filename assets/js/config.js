/*
 * Site configuration — the one place to add links and facts that are not
 * confirmed yet. Anything left as null (or an empty list) stays hidden on
 * the website. Nothing here is shown until you fill it in.
 */
window.PTQ_CONFIG = {
  links: {
    email: null,    // hidden on purpose; set to show an Email row in Contact
    phone: null,    // hidden on purpose; set to show a Phone row in Contact
    github: "https://github.com/jocyphm16",
    linkedin: null, // e.g. "https://www.linkedin.com/in/..."
    scholar: null,  // e.g. "https://scholar.google.com/citations?user=..."
    cv: null        // e.g. "assets/Pham-Thi-Thuy-Quynh-CV.pdf"
  },

  // AI-Based Online Exam Proctoring (L2CS-Net)
  proctoring: {
    year: null,       // year of the UTC first prize, e.g. "2025"
    advisor: null,    // supervisor name, if you want it credited
    coauthors: null,  // e.g. "Nguyen Van A, Tran Thi B"
    paperUrl: null,   // paper / report PDF
    codeUrl: null,    // GitHub repository
    demoUrl: null,    // demo video
    // Optional: your specific contributions, one sentence each. When this
    // list has items it replaces the general description on the project page.
    contributions: []
  },

  // Repository or write-up links for the other projects
  projects: {
    speechToSign: null,
    metro: null,
    boardingHouse: null,
    pharmacy: null
  }
};
