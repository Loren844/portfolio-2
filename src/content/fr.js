// Contenu en français.
export default {
  nav: ["Accueil", "À propos", "Expériences", "Projets", "Compétences", "Formation", "Contact"],
  kicker: "J1 · Entrée du signal",
  role: "Ingénieur logiciel embarqué",
  // Relevés de l'accueil : [valeur, légende]
  stats: [
    ["4+ ans", "En alternance"],
    ["C, C++, Rust", "Langages embarqués"],
    ["FR · IT · EN", "Langues parlées"],
  ],
  goal: "Recherche un CDI en région parisienne, dès septembre 2027.",
  contact: "Me contacter",
  mailSubject: "Contact depuis votre portfolio",
  cv: "Voir mon CV",
  start: "Suivre le signal",
  hint: "Faites défiler la page, ou cliquez sur un composant de la carte.",
  captions: [
    "",
    "Le microcontrôleur, cerveau de la carte.",
    "Trois puces, une par expérience.",
    "Huit LED, une par projet.",
    "Cinq condensateurs, un par domaine.",
    "Le quartz, qui donne le rythme depuis le début.",
    "L'antenne, pour entrer en communication.",
  ],
  about: [
    "Je suis Lorenzo Baladier, élève ingénieur en dernière année à Polytech Nice Sophia (parcours IoT & CPS) et apprenti ingénieur logiciel embarqué & SDV chez Ampere Software Technology (Groupe Renault).",
    "Je travaille sur le véhicule défini par logiciel : bring-up sur Raspberry Pi et Cuttlefish, communication orientée services (SOME/IP, Protobuf), CI/CD et outillage en Rust. Lors d'un stage au Vietnam (DNIIT), j'ai réalisé l'asservissement visuel d'un bras robotique SCARA avec ROS 2, MoveIt 2 et YOLO.",
    "Langages : Rust, C, C++, Python, Java. Je m'intéresse à l'embarqué, à l'automobile et à la robotique.",
  ],
  experience: [
    {
      title: "Ingénieur logiciel embarqué & SDV (apprentissage)",
      company: "Ampere Software Technology (Groupe Renault), Biot",
      dates: "Septembre 2024 – aujourd'hui",
      points: [
        "Conception et benchmark de CarOS, une plateforme de développement automobile basée sur l'environnement Software-Defined Vehicle de Google.",
        "Bring-up de la plateforme sur Raspberry Pi et sur appareils virtuels Cuttlefish, mise en place des pipelines CI/CD.",
        "Réalisation de cas d'usage de bout en bout : communication orientée services, diagnostic véhicule et traitement de données.",
        "Réécriture d'un prototype Python en un outil CLI/TUI modulaire en Rust générant des commandes de test SOME/IP, Protobuf et GraphQL, testé avec des mocks et intégré à GitLab CI.",
      ],
    },
    {
      title: "Stage robotique & vision par ordinateur",
      company: "DNIIT, Da Nang, Vietnam",
      dates: "Mai 2026 – août 2026",
      points: [
        "Asservissement visuel en boucle fermée d'un bras industriel SCARA pour du pick-and-place de cibles en mouvement.",
        "Détection d'objets et estimation de pose en temps réel avec YOLO, intégrées à ROS 2 et MoveIt 2.",
        "Validation de la cinématique et de la commande PID sous MATLAB et Gazebo avant déploiement sur le robot réel.",
      ],
    },
    {
      title: "Développeur logiciel (apprentissage)",
      company: "European Systems Integration, Le Cannet",
      dates: "Septembre 2022 – juillet 2024",
      points: [
        "Développement d'une application Java d'export JSON de données depuis une base distante.",
        "Automatisation des tests de bout en bout avec Selenium/TestNG, puis migration vers TypeScript/Cypress.",
      ],
    },
  ],
  projects: [
    {
      title: "Asservissement visuel d'un robot SCARA",
      text: "ROS 2, MoveIt 2, YOLO, MATLAB. Saisie d'objets en mouvement guidée par caméra, de la simulation au robot réel. Stage DNIIT, 2026.",
    },
    {
      title: "ORCAS",
      text: "Rust, Modbus TCP, MQTT, Docker. Supervision des bassins d'un aquarium avec jumeau numérique ; contrôleur de bassin écrit en Rust. Projet Polytech, 2026, en cours.",
    },
    {
      title: "trafficBot",
      text: "ROS 2, Gazebo, Raspberry Pi 4. Un TurtleBot3 suit un circuit et respecte la signalisation, testé en simulation puis sur le robot. Projet Polytech, 2026, en cours.",
    },
    {
      title: "Détection embarquée des panneaux",
      text: "TFLite INT8, ONNX, Hailo. Modèle du trafficBot optimisé et mesuré sur Raspberry Pi 4 et 5 : temps d'inférence et consommation. Cours Edge AI, 2026, en cours.",
    },
    {
      title: "ADE",
      text: "FreeRTOS, I2C, MQTT, C. Jeu de désamorçage : une bombe sur Arduino, reliée à une passerelle Raspberry Pi. Cours OS embarqués, 2026, en cours.",
    },
    {
      title: "Ipse",
      text: "Rust, MCP. Application de bureau (Windows, macOS, Linux) qui garde la mémoire d'une IA dans des fichiers locaux ; versions publiées et intégration continue. Projet personnel, 2026.",
    },
    {
      title: "Émulateur CHIP-8 en Rust",
      text: "Rust, SDL2, 2025. Boucle fetch-decode-execute, mémoire, registres, timers, affichage et clavier.",
    },
    {
      title: "OpenPiston",
      text: "TypeScript, React, Docker. Tableau de bord auto-hébergé pour suivre une recherche d'emploi à partir d'un dépôt Git. Projet personnel, 2026.",
    },
  ],
  skillGroups: ["Langages", "Embarqué et automobile", "Robotique et vision", "Outils", "Langues"],
  spokenLanguages: ["Français, natif", "Italien, courant (EsaBac)", "Anglais, TOEIC 955/990"],
  education: [
    {
      dates: "2024 – 2027",
      title: "Diplôme d'ingénieur en informatique, parcours IoT & CPS, en apprentissage",
      school: "Polytech Nice Sophia, Université Côte d'Azur",
    },
    {
      dates: "2022 – 2024",
      title: "DUT Informatique en alternance",
      school: "IUT Nice Côte d'Azur, Sophia Antipolis",
    },
    {
      dates: "2019 – 2022",
      title: "Baccalauréat général, section EsaBac (double diplôme franco-italien), mention Très Bien",
      school: "Lycée Pierre et Marie Curie, Menton",
    },
  ],
  contactIntro: "Vous pouvez me contacter par les moyens ci-dessous.",
  contactLabels: ["E-mail", "LinkedIn", "GitHub"],
  free: {
    enter: "Vue libre",
    exit: "Visite guidée",
    open: "Ouvrir la section",
    reset: "Recentrer",
    zoomIn: "Zoomer",
    zoomOut: "Dézoomer",
    title: "Vue libre",
    hints: [
      "Glissez pour tourner la carte",
      "Molette ou pincement pour zoomer",
      "Cliquez un point pour vous en approcher",
      "Clic droit ou deux doigts pour déplacer",
    ],
  },
};
