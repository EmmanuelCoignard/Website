/* ==========================================================================
   Emmanuel Coignard - Interactive CV Application Logic
   Global Multi-Language Store (ES / FR / EN) - Comprehensive Translation Coverage
   ========================================================================== */

const translations = {
    es: {
        // Navigation & Common
        nav_about: "Sobre mí",
        nav_timeline: "Formación & Exp.",
        nav_projects: "Proyectos",
        nav_skills: "Habilidades",
        nav_languages: "Idiomas",
        print_cv: "CV PDF",
        back_to_projects: "← Volver a Proyectos",
        status_badge: "Buscando prácticas en GEII",
        
        // Hero
        hero_greeting: "Hola, soy",
        hero_subtitle: "Estudiante en ingeniería electrónica e informática industrial",
        hero_desc: "Apasionado por la robótica, la programación en C/Python, el diseño de microcontroladores y autómatas en la IUT de Cachan. Buscando activamente prácticas profesionales.",
        btn_download_cv: "Descargar CV (PDF)",
        btn_projects: "Ver Proyectos",
        
        // Contact
        contact_phone: "Teléfono",
        contact_email: "Correo Electrónico",
        contact_address: "Ubicación",
        
        // Timeline Section
        section_timeline_tag: "Trayectoria",
        section_timeline_title: "Formación & Experiencia",
        section_timeline_desc: "Mi recorrido académico y profesional en ingeniería eléctrica e informática.",
        header_education: "Formación Académica",
        header_experience: "Experiencia Profesional",
        
        edu_1_title: "BUT Génie Électrique et Informatique Industrielle",
        edu_1_org: "IUT de Cachan (94)",
        edu_1_date: "2025 - 2028",
        edu_1_detail: "Especialización en robótica, sistemas embebidos, autómatas programables y microcontroladores.",
        
        edu_2_title: "Bachillerato Científico",
        edu_2_org: "Liceo Sagrado Corazón, Valencia, Venezuela",
        edu_2_date: "2024",
        edu_2_detail: "Bachillerato científico orientado a matemáticas y ciencias físicas.",
        
        exp_1_title: "Tutor de Matemáticas",
        exp_1_org: "Liceo Sagrado Corazón",
        exp_1_date: "Sept. 2023 - Jul. 2024",
        exp_1_l1: "Organización de clases de apoyo pedagógico.",
        exp_1_l2: "Elaboración de guías prácticas de ejercicios.",
        exp_1_l3: "Acompañamiento pedagógico con alumnos de secundaria.",

        // Projects Section (Index)
        section_projects_tag: "Portafolio",
        section_projects_title: "Proyectos de Ingeniería",
        section_projects_desc: "Haz clic en cada proyecto para abrir su página individual dedicada.",
        
        proj_1_title: "Estación de Triaje & Brazo Robótico",
        proj_1_location: "IUT de Cachan (94) | 2026",
        proj_1_l1: "Sistema completo: Robot Zumo (ESP32) + Brazo Robótico (Autómata WAGO CC100).",
        proj_1_l2: "Triaje automático por color (I2C U009) y servomotores Dynamixel.",
        proj_1_l3: "Diseño de tarjetas PCB en KiCad, gabinete de control y modelado 3D en SolidWorks.",

        proj_2_title: "Proyecto Gamel Trophy: Robot Seguidor 'La Gamelle'",
        proj_2_location: "IUT de Cachan (94) | 2025 - 2026",
        proj_2_l1: "Gamel Trophy: Robot autónomo sobre pista negra (~19s homologación).",
        proj_2_l2: "Diseño KiCad: Tarjeta de Sensores (5x CNY70) y Tarjeta de Potencia (IRL510).",
        proj_2_l3: "MPLAB XC8: Máquina de estados, control PD y toma de atajos a 90°.",
        proj_details_btn: "Ver detalles",

        // Skills Section
        section_skills_tag: "Conocimientos",
        section_skills_title: "Habilidades Técnicas",
        section_skills_desc: "Software, lenguajes de programación y herramientas de desarrollo.",
        filter_all: "Todos",
        filter_prog: "Programación",
        filter_cad: "CAD / PCB",
        filter_tools: "Herramientas",

        // Languages Section
        section_extra_tag: "Perfil",
        section_extra_title: "Idiomas",
        box_languages: "Idiomas",

        lang_fr: "Francés",
        lang_fr_level: "C2 • Bilingüe",
        lang_en: "Inglés",
        lang_en_level: "C1 • Avanzado",
        lang_es: "Español",
        lang_es_level: "Nativo",
        lang_de: "Alemán",
        lang_de_level: "A2 • Intermedio",

        // Footer
        footer_text: "© 2026 Emmanuel Coignard. Todos los derechos reservados.",

        // Standalone Page 1: Triage Station
        triage_title: "Estación de Triaje & Brazo Robótico",
        triage_subtitle: "Sistema automatizado completo de selección de pelotas combinando Robot móvil Zumo (ESP32) y Brazo Robótico (WAGO CC100 / Servos Dynamixel RS485)",
        triage_pres_heading: "1. Presentación del Sistema de Triaje Automatizado",
        triage_about_title: "Presentación del Proyecto E&R",
        triage_about_p1: "Este proyecto de Ingeniería e Investigación (E&R) realizado en el IUT de Cachan (2025/2026) por el equipo de Emmanuel Coignard tiene como objetivo diseñar una celda de triaje industrial totalmente autónoma para pelotas de ping pong (rojas, verdes, azules). El sistema se divide en dos subconjuntos complementarios: un Robot móvil Zumo a orugas encargado de navegar y transportar las pelotas, y un Brazo Robótico articulado encargado de sujetar, clasificar por color y depositar las pelotas en sus depósitos.",
        triage_about_p2: "La arquitectura combina control embebido en tiempo real sobre microcontrolador ESP32 para el robot móvil y un autómata industrial WAGO CC100 conectado a un sensor de color I2C U009 y servomotores industriales Dynamixel (con puente de comunicación RS485 a TTL) para el brazo manipulador.",
        
        triage_gal1_title: "Robot Móvil Zumo a Orugas",
        triage_gal1_desc: "Robot a orugas equipado con 2 motores CC a puente en H, un soporte de pelota impreso en 3D bajo SolidWorks y sensores CNY70.",
        triage_gal2_title: "Brazo Robótico 3 Ejes + Pinza",
        triage_gal2_desc: "Brazo articulado impulsado por 3 servomotores Dynamixel y una pinza de sujeción (Gripper), asegurando la clasificación en los depósitos.",
        triage_gal3_title: "Gabinete de Control & Cableado Industrial",
        triage_gal3_desc: "Integración del gabinete eléctrico con autómata WAGO CC100, disyuntor Schneider, convertidores Mean Well 230V/24V/12V/5V y consola IHM.",
        
        triage_arch_heading: "2. Arquitectura del Sistema, PCB KiCad & Cableado QElectroTech",
        triage_diag1_title: "Diagrama Sinóptico - Robot Zumo (ESP32)",
        triage_diag1_desc: "Alimentado por 4 pilas AA (5VDC), el PCB principal basado en el ESP32 recibe las señales analógicas de los sensores CNY70 y controla el puente H por PWM.",
        triage_diag2_title: "Diagrama Sinóptico - Gabinete & Brazo Robótico (WAGO CC100)",
        triage_diag2_desc: "Alimentación de red 230V convertida a 24V, 12V y 5V por módulos Mean Well. El ESP32 analiza el color con el sensor I2C U009 y transmite los estados al autómata WAGO CC100.",
        triage_kicad1_title: "Tarjeta Principal Zumo ESP32 (KiCad)",
        triage_kicad1_desc: "Diseño de la tarjeta PCB en KiCad con microcontrolador ESP32, regulador 7805, botones de interfaz y conectores Omnimate.",
        triage_kicad2_title: "Tarjeta Interfaz Sensor de Color (KiCad)",
        triage_kicad2_desc: "PCB desarrollado en KiCad con ESP32 dedicado al procesamiento de imagen/color por I2C y conversión a las entradas del autómata WAGO.",

        triage_bottom_specs_heading: "3. Especificaciones Técnicas & Código C++ / PlatformIO",
        triage_spec1_title: "Microcontrolador ESP32 & PlatformIO",
        triage_spec1_desc: "Desarrollo en Visual Studio Code con PlatformIO (Framework Arduino C++). Algoritmo de seguimiento de línea autónomo y regulación de velocidad.",
        triage_spec2_title: "Soporte de Pelota Impreso en 3D",
        triage_spec2_desc: "Diseño en SolidWorks e impresión 3D FDM de un embudo de recepción de pelota sobre el chasis Zumo con sensor óptico de presencia.",
        triage_spec3_title: "Servomotores Industriales Dynamixel",
        triage_spec3_desc: "3 servomotores de comunicación serie y puente RS485 a TTL para la rotación de base, elevación y apertura/cierre de la pinza.",
        triage_spec4_title: "Discriminación Óptica de Color",
        triage_spec4_desc: "Análisis espectral vía sensor I2C U009 decodificado en 4 combinaciones lógicas (Sin pelota = 00, Verde = 10, Azul = 01, Roja = 11) enviadas al WAGO CC100.",
        triage_c_code_title: "Código Fuente Embebido ESP32 / PlatformIO (C++)",

        // Standalone Page 2: Line Follower Robot
        line_title: "Proyecto Gamel Trophy: Robot Seguidor 'La Gamelle'",
        gamel_title: "Proyecto Gamel Trophy: Robot Seguidor 'La Gamelle'",
        line_subtitle: "Robot móvil autónomo de alta velocidad con 5 sensores IR, circuito impreso PCB en KiCad y control proporcional-derivativo (PD)",
        gamel_subtitle: "Robot móvil autónomo de alta velocidad con 5 sensores IR, circuito impreso PCB en KiCad y control proporcional-derivativo (PD)",
        robot_pres_heading: "1. Presentación del Robot 'La Gamelle'",
        line_pres_heading: "1. Presentación del Robot 'La Gamelle'",
        robot_about_title: "¿Qué es 'La Gamelle'?",
        line_about_title: "¿Qué es 'La Gamelle'?",
        robot_about_p1: "'La Gamelle' es el apodo dado en el IUT de Cachan al robot seguidor de línea autónomo diseñado especialmente para competir en el emblemático Gamel Trophy (2025/2026). Desarrollado en pareja en el BUT GEII bajo la supervisión de M. Fabien Parrain y M. Jean Yves Le Chenadec, este robot embebido tiene como objetivo principal recorrer un circuito complejo en pista negra siguiendo una línea blanca sin ayuda exterior.",
        line_about_p1: "'La Gamelle' es el apodo dado en el IUT de Cachan al robot seguidor de línea autónomo diseñado especialmente para competir en el emblemático Gamel Trophy (2025/2026). Desarrollado en pareja en el BUT GEII bajo la supervisión de M. Fabien Parrain y M. Jean Yves Le Chenadec, este robot embebido tiene como objetivo principal recorrer un circuito complejo en pista negra siguiendo una línea blanca sin ayuda exterior.",
        robot_about_p2: "El robot integra una estructura de hardware completa que incluye un chasis móvil motorizado a corriente continua, pantalla LCD de interfaz, tarjeta de 5 sensores infrarrojos, sensor de fin de carrera (FDC), conector jack de seguridad y tarjeta hacheur a MOSFETs IRL510. Durante la fase de clasificación, 'La Gamelle' validó su circuito de homologación con un excelente tiempo de aproximadamente 19 segundos.",
        line_about_p2: "El robot integra una estructura de hardware completa que incluye un chasis móvil motorizado a corriente continua, pantalla LCD de interfaz, tarjeta de 5 sensores infrarrojos, sensor de fin de carrera (FDC), conector jack de seguridad y tarjeta hacheur a MOSFETs IRL510. Durante la fase de clasificación, 'La Gamelle' validó su circuito de homologación con un excelente tiempo de aproximadamente 19 segundos.",
        
        hardware_arch_heading: "2. Arquitectura Electrónica & Esquemáticos KiCad",
        line_arch_heading: "2. Arquitectura Electrónica & Esquemáticos KiCad",
        synoptique_heading: "Esquema Sinóptico del Sistema",
        synoptique_title: "Arquitectura Global (Diagrama Sinóptico)",
        synoptique_desc: "La arquitectura general conecta una batería de 12V que alimenta directamente la tarjeta hacheur y se reduce a 5V mediante reguladores 7805 para el microcontrolador y sensores. Los 5 sensores envían señales analógicas (AN1-AN5) al microcontrolador, que genera señales PWM para controlar los motores.",
        
        line_kicad1_title: "Tarjeta Capteur de Línea (KiCad)",
        line_kicad1_desc: "Diseño del esquema en KiCad integrando 5 sensores infrarrojos CNY70, resistencias de tracción y regulador de tensión 7805.",
        line_kicad2_title: "Tarjeta Hacheur de Potencia (KiCad)",
        line_kicad2_desc: "Circuito de potencia basado en MOSFETs IRL510 para controlar la velocidad de los motores de 12V mediante señales PWM del microcontrolador.",

        bottom_specs_heading: "3. Especificaciones Técnicas & Código C Embebido",
        line_bottom_specs_heading: "3. Especificaciones Técnicas & Código C Embebido",
        line_spec1_title: "Sensores Ópticos Infrarrojos CNY70",
        line_spec1_desc: "Ubicados bajo el chasis a menos de 10 mm del suelo. 3 sensores centrales para el seguimiento de línea continuo y 2 sensores exteriores para detección de atajos a 90°.",
        line_spec2_title: "Control de Motores Hacheur PWM",
        line_spec2_desc: "Control individual de los dos motores de corriente continua de 12V mediante modulación por ancho de pulsos (PWM) generada bajo MPLAB XC8.",
        line_spec3_title: "Control PD & Normalización Dinámica",
        line_spec3_desc: "Cálculo de error, normalización dinámica (0-100), filtrado digital por varianza y corrección Proporcional-Derivativa en tiempo real.",
        cat_prog_title: "Programación & Sistemas Embebidos",
        cat_cad_title: "CAD, PCB & Diseño 3D",
        cat_tools_title: "Automatización & Herramientas",
        
        c_code_title: "Código C Oficial del Robot (MPLAB XC8)",
        line_c_code_title: "Código C Oficial del Robot (MPLAB XC8)",
        video_demo_title: "Demostración en Video — Homologación en Pista (~19s)",
        zumo_showcase_title: "Robot Móvil Zumo (ESP32) & PCB KiCad a Medida",
        zumo_showcase_p1: "El robot a orugas Zumo lleva a bordo una tarjeta PCB personalizada diseñada en KiCad con microcontrolador ESP32, encargada del seguimiento de línea óptico (CNY70), control de motores CC por PWM y transporte de pelotas con embudo impreso en 3D.",
        zumo_photo_label: "Robot Zumo Real con Embudo 3D",
        pcb_photo_label: "Tarjeta PCB ESP32 (KiCad)",
        pcb_sub_desc: "Diseñada y ruteada a medida para el chasis Zumo"
    },
    fr: {
        // Navigation & Common
        nav_about: "À propos",
        nav_timeline: "Formation & Exp.",
        nav_projects: "Projets",
        nav_skills: "Compétences",
        nav_languages: "Langues",
        print_cv: "CV PDF",
        back_to_projects: "← Retour aux Projets",
        status_badge: "Recherche de stage en GEII",
        
        // Hero
        hero_greeting: "Bonjour, je suis",
        hero_subtitle: "Étudiant en Génie Électrique et Informatique Industrielle (GEII)",
        hero_desc: "Passionné par la robotique, la programmation C/Python, la conception de microcontrôleurs et d'automates à l'IUT de Cachan. Recherche activement un stage.",
        btn_download_cv: "Télécharger le CV (PDF)",
        btn_projects: "Voir les projets",
        
        // Contact
        contact_phone: "Téléphone",
        contact_email: "Email",
        contact_address: "Localisation",
        
        // Timeline Section
        section_timeline_tag: "Parcours",
        section_timeline_title: "Formation & Expériences",
        section_timeline_desc: "Mon parcours académique et professionnel en génie électrique et informatique.",
        header_education: "Formation Académique",
        header_experience: "Expériences Professionnelles",
        
        edu_1_title: "BUT Génie Électrique et Informatique Industrielle",
        edu_1_org: "IUT de Cachan (94)",
        edu_1_date: "2025 - 2028",
        edu_1_detail: "Spécialisation en robotique, systèmes embarqués, automates et microcontrôleurs.",
        
        edu_2_title: "Baccalauréat Série Scientifique",
        edu_2_org: "Lycée Sacré Cœur, Valencia, Venezuela",
        edu_2_date: "2024",
        edu_2_detail: "Baccalauréat scientifique axé sur les mathématiques et la physique.",
        
        exp_1_title: "Tuteur en mathématiques",
        exp_1_org: "Lycée Sacré Cœur",
        exp_1_date: "Sept. 2023 - Juill. 2024",
        exp_1_l1: "Organisation des cours de soutien.",
        exp_1_l2: "Réalisation des guides de travail.",
        exp_1_l3: "Expérience avec des élèves de troisième et quatrième.",

        // Projects Section (Index)
        section_projects_tag: "Portfolio",
        section_projects_title: "Projets Réalisés",
        section_projects_desc: "Cliquez sur chaque projet pour ouvrir sa page individuelle dédiée.",
        
        proj_1_title: "Station de Triage & Bras Robotisé",
        proj_1_location: "IUT de Cachan (94) | 2026",
        proj_1_l1: "Système complet : Robot Zumo (ESP32) + Bras Robotisé (Automate WAGO CC100).",
        proj_1_l2: "Tri automatique par couleur (I2C U009) & servomoteurs Dynamixel (RS485/TTL).",
        proj_1_l3: "Conception PCBs KiCad, coffret de commande & modélisation 3D SolidWorks.",

        proj_2_title: "Projet Gamel Trophy : Robot Suiveur 'La Gamelle'",
        proj_2_location: "IUT de Cachan (94) | 2025 - 2026",
        proj_2_l1: "Gamel Trophy : Robot autonome sur tapis noir (~19s homologation).",
        proj_2_l2: "Routage KiCad : Carte Capteurs (5x CNY70) & Carte Hacheur (IRL510).",
        proj_2_l3: "MPLAB XC8 : Machine à états, asservissement PD & prise de raccourcis à 90°.",
        proj_details_btn: "Voir détails",

        // Skills Section
        section_skills_tag: "Savoir-faire",
        section_skills_title: "Compétences & Logiciels",
        section_skills_desc: "Logiciels, langages de programmation et outils de développement.",
        filter_all: "Tous",
        filter_prog: "Programmation",
        filter_cad: "CAO / PCB",
        filter_tools: "Logiciels",

        // Languages Section
        section_extra_tag: "Profil",
        section_extra_title: "Langues",
        box_languages: "Langues",

        lang_fr: "Français",
        lang_fr_level: "C2 • Bilingue",
        lang_en: "Anglais",
        lang_en_level: "C1 • Courant",
        lang_es: "Espagnol",
        lang_es_level: "Natif",
        lang_de: "Allemand",
        lang_de_level: "A2 • Intermédiaire",

        // Footer
        footer_text: "© 2026 Emmanuel Coignard. Tous droits réservés.",

        // Standalone Page 1: Triage Station
        triage_title: "Conception d'une Station de Triage & Bras Robotisé",
        triage_subtitle: "Système automatisé complet de tri de balles associant un Robot mobile Zumo (ESP32) et un Bras Robotisé (WAGO CC100 / Servos Dynamixel RS485)",
        triage_pres_heading: "1. Présentation du Système de Triage Automatisé",
        triage_about_title: "Présentation du Projet E&R",
        triage_about_p1: "Ce projet d'Ingénierie & Recherche (E&R) réalisé à l'IUT de Cachan (2025/2026) par l'équipe d'Emmanuel Coignard vise à concevoir une cellule de tri industrielle totalement autonome pour balles de ping-pong (rouges, vertes, bleues). Le système est découpé en deux sous-ensembles complémentaires interconnectés : un Robot mobile Zumo à chenilles chargé de naviguer sur la piste et transporter les balles, et un Bras Robotisé articulé chargé de saisir, trier par couleur et déposer les balles dans les réservoirs dédiés.",
        triage_about_p2: "L'architecture combine le contrôle embarqué temps réel sur microcontrôleur ESP32 (programmé en C++ sous PlatformIO / Arduino Framework) pour le robot mobile et un automate industriel WAGO CC100 relié à un capteur de couleur I2C U009 et à des servomoteurs industriels Dynamixel (avec pont de communication RS485 à TTL) pour le bras manipulateur.",
        
        triage_gal1_title: "Robot Mobile Zumo à Chenilles",
        triage_gal1_desc: "Robot à chenilles fourni par l'IUT, équipé de 2 moteurs CC à pont en H, d'un support de balle imprimé en 3D sous SolidWorks et de capteurs CNY70.",
        triage_gal2_title: "Bras Robotisé 3 Axes + Pince",
        triage_gal2_desc: "Bras articulé mû par 3 servomoteurs Dynamixel et une pince de préhension (Gripper), assurant le rangement dans le réservoir de stockage.",
        triage_gal3_title: "Armoire de Commande & Câblage",
        triage_gal3_desc: "Intégration du coffret électrique avec automate WAGO CC100, disjoncteur Schneider, convertisseurs 230V/24V/12V/5V Mean Well et pupitre IHM.",
        
        triage_arch_heading: "2. Architecture Système, PCB KiCad & Câblage QElectroTech",
        triage_diag1_title: "Diagramme Synoptique - Robot Zumo (ESP32)",
        triage_diag1_desc: "Alimenté par 4 piles AA (5VDC), le PCB principal basé sur l'ESP32 reçoit les signaux analogiques de la carte 4x capteurs CNY70 et du capteur de présence de balle TOR, puis pilote le Pont en H par signaux PWM.",
        triage_diag2_title: "Diagramme Synoptique - Armoire & Bras Robotisé (WAGO CC100)",
        triage_diag2_desc: "Alimentation secteur 230V convertie en 24V, 12V et 5V par modules Mean Well. L'ESP32 traite l'analyse de couleur via le capteur I2C U009 et transmet les états aux entrées analogiques du WAGO CC100.",
        triage_kicad1_title: "Carte Principale Zumo ESP32 (KiCad)",
        triage_kicad1_desc: "Conception du PCB sous KiCad avec carte de développement ESP32, régulateur 7805, boutons poussoirs IHM, potentiomètre et connecteurs Omnimate.",
        triage_kicad2_title: "Carte Interface Capteur de Couleur (KiCad)",
        triage_kicad2_desc: "PCB développé sous KiCad hébergeant l'ESP32 dédié au traitement d'image/couleur I2C et la conversion vers les entrées d'automate WAGO.",

        triage_bottom_specs_heading: "3. Spécifications Techniques & Code C++ / PlatformIO",
        triage_spec1_title: "Microcontrôleur ESP32 & PlatformIO",
        triage_spec1_desc: "Développement sous Visual Studio Code avec PlatformIO (Framework Arduino C++). Algorithme de suivi de ligne autonome par réflexion infrarouge (4x CNY70) et régulation de vitesse.",
        triage_spec2_title: "Support de Balle SolidWorks 3D",
        triage_spec2_desc: "Conception sous SolidWorks et impression 3D FDM d'un entonnoir de réception de balle sur le châssis Zumo, intégrant un capteur optique d'embouchure.",
        triage_spec3_title: "Servomoteurs Industriels Dynamixel",
        triage_spec3_desc: "3 servomoteurs à communication série et pont RS485 vers TTL assurant la rotation de base, l'élévation d'épaule/coude et l'ouverture/fermeture de la pince (Gripper).",
        triage_spec4_title: "Discrimination Optique de Couleur",
        triage_spec4_desc: "Analyse spectrale via le capteur I2C U009 décodée en 4 combinaisons logiques (Pas de balle = 00, Verte = 10, Bleue = 01, Rouge = 11) envoyées au WAGO CC100.",
        triage_c_code_title: "Code Source Embarqué ESP32 / PlatformIO (C++)",

        // Standalone Page 2: Line Follower Robot (Keys & Aliases)
        line_title: "Projet Gamel Trophy : Robot Suiveur 'La Gamelle'",
        gamel_title: "Projet Gamel Trophy : Robot Suiveur 'La Gamelle'",
        line_subtitle: "Robot autonome de compétition conçu et fabriqué à l'IUT de Cachan sous microcontrôleur PIC18F4550",
        gamel_subtitle: "Robot mobile autonome haute vitesse avec 5 capteurs IR, cartes PCB sur KiCad et asservissement proportionnel-dérivé (PD)",
        robot_pres_heading: "1. Présentation du Robot 'La Gamelle'",
        line_pres_heading: "1. Présentation du Robot 'La Gamelle'",
        robot_about_title: "Qu'est-ce que 'La Gamelle' ?",
        line_about_title: "Qu'est-ce que 'La Gamelle' ?",
        robot_about_p1: "'La Gamelle' est le surnom donné à l'IUT de Cachan au robot suiveur de ligne autonome conçu spécialement pour participer aux épreuves emblématiques du Gamel Trophy (2025/2026). Développé en binôme dans le cadre du BUT Génie Électrique et Informatique Industrielle (GEII) sous l'encadrement de M. Fabien Parrain et M. Jean Yves Le Chenadec, ce robot embarqué a pour objectif principal de parcourir un circuit complexe composé d'un tapis noir et d'une ligne blanche au sol, sans aucune aide extérieure.",
        line_about_p1: "'La Gamelle' est le surnom donné à l'IUT de Cachan au robot suiveur de ligne autonome conçu spécialement pour participer aux épreuves emblématiques du Gamel Trophy (2025/2026). Développé en binôme dans le cadre du BUT Génie Électrique et Informatique Industrielle (GEII) sous l'encadrement de M. Fabien Parrain et M. Jean Yves Le Chenadec, ce robot embarqué a pour objectif principal de parcourir un circuit complexe composé d'un tapis noir et d'une ligne blanche au sol, sans aucune aide extérieure.",
        robot_about_p2: "Le robot intègre une structure matérielle complète comprenant un châssis mobile motorisé à courant continu, un écran LCD pour l'interface homme-machine, une carte capteurs à 5 canaux infrarouges, un bouton de fin de course (FDC), un connecteur jack de sécurité et une carte hacheur à MOSFETs IRL510. Lors de la phase de qualification, 'La Gamelle' a validé son parcours d'homologation avec un temps remarquable d'environ 19 secondes.",
        line_about_p2: "Le robot intègre une structure matérielle complète comprenant un châssis mobile motorisé à courant continu, un écran LCD pour l'interface homme-machine, une carte capteurs à 5 canaux infrarouges, un bouton de fin de course (FDC), un connecteur jack de sécurité et une carte hacheur à MOSFETs IRL510. Lors de la phase de qualification, 'La Gamelle' a validé son parcours d'homologation avec un temps remarquable d'environ 19 secondes.",
        
        hardware_arch_heading: "2. Architecture Électronique & Schémas KiCad",
        line_arch_heading: "2. Architecture Électronique & Schémas KiCad",
        synoptique_heading: "Schéma Synoptique du Système",
        synoptique_title: "Architecture Globale (Schéma Synoptique)",
        synoptique_desc: "L'architecture globale relie une batterie 12V au plomb, alimentant directement la carte hacheur et abaissée à 5V via des régulateurs 7805 pour le microcontrôleur et les capteurs. Les 5 capteurs envoient des signaux analogiques (AN1-AN5) au microcontrôleur, qui génère ensuite deux signaux PWM (MLI) vers la carte hacheur pour piloter précisément la vitesse de chaque moteur.",
        
        line_kicad1_title: "Carte Capteur (KiCad)",
        line_kicad1_desc: "Conception du schéma sur KiCad intégrant 5 capteurs infrarouges CNY70, des résistances de pull-up et un régulateur de tension 7805.",
        line_kicad2_title: "Carte Hacheur (KiCad)",
        line_kicad2_desc: "Circuit de puissance basé sur des MOSFETs IRL510 permettant de contrôler la vitesse des moteurs 12V via les signaux PWM du microcontrôleur.",

        bottom_specs_heading: "3. Spécifications Techniques & Code C Embarqué",
        line_bottom_specs_heading: "3. Spécifications Techniques & Code C Embarqué",
        line_spec1_title: "Capteurs Optiques CNY70",
        line_spec1_desc: "Disposés sous le châssis à moins de 10 mm du sol. 3 capteurs centraux pour le suivi de ligne continu et 2 capteurs extérieurs pour la détection des raccourcis à 90°.",
        line_spec2_title: "Commande Moteurs Hacheur",
        line_spec2_desc: "Contrôle individuel des deux moteurs 12V à courant continu par modulation de largeur d'impulsion (PWM/MLI) générée par le compilateur XC8 sur MPLAB.",
        line_spec3_title: "Asservissement PD & Normalisation",
        line_spec3_desc: "Calcul d'erreur, normalisation dynamique (0-100), filtrage numérique par variance et correction Proportionnelle-Dérivée.",
        cat_prog_title: "Programmation & Systèmes Embarqués",
        cat_cad_title: "CAO, PCB & Modélisation 3D",
        cat_tools_title: "Automatisme & Outils Industriels",
        
        c_code_title: "Code Source C Officiel (MPLAB XC8)",
        line_c_code_title: "Code Source C Officiel (MPLAB XC8)",
        video_demo_title: "Démonstration en Vidéo — Homologation sur Piste (~19s)",
        zumo_showcase_title: "Robot Mobile Zumo (ESP32) & PCB KiCad Sur-Mesure",
        zumo_showcase_p1: "Le robot à chenilles Zumo embarque une carte PCB personnalisée conçue sous KiCad avec microcontrôleur ESP32, assurant le suivi de ligne optique (CNY70), la commande PWM des moteurs CC et le transport de balles via entonnoir imprimé en 3D.",
        zumo_photo_label: "Robot Zumo Réel avec Entonnoir 3D",
        pcb_photo_label: "Carte PCB ESP32 (KiCad)",
        pcb_sub_desc: "Conçue et routée sur-mesure pour le châssis Zumo"
    },
    en: {
        // Navigation & Common
        nav_about: "About",
        nav_timeline: "Education & Exp.",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_languages: "Languages",
        print_cv: "CV PDF",
        back_to_projects: "← Back to Projects",
        status_badge: "Seeking GEII Internship",
        
        // Hero
        hero_greeting: "Hi, I'm",
        hero_subtitle: "Electrical Engineering & Industrial Computer Science Student",
        hero_desc: "Passionate about robotics, C/Python programming, microcontroller design, and industrial automation at IUT de Cachan. Actively seeking an internship.",
        btn_download_cv: "Download CV (PDF)",
        btn_projects: "Explore Projects",
        
        // Contact
        contact_phone: "Phone",
        contact_email: "Email",
        contact_address: "Location",
        
        // Timeline Section
        section_timeline_tag: "Background",
        section_timeline_title: "Education & Experience",
        section_timeline_desc: "My academic and professional journey in electrical and computer engineering.",
        header_education: "Education",
        header_experience: "Work Experience",
        
        edu_1_title: "Bachelor of Technology in GEII",
        edu_1_org: "IUT de Cachan (94)",
        edu_1_date: "2025 - 2028",
        edu_1_detail: "Specialization in robotics, embedded systems, PLCs, and microcontrollers.",
        
        edu_2_title: "Scientific High School Diploma",
        edu_2_org: "Lycée Sacré Cœur, Valencia, Venezuela",
        edu_2_date: "2024",
        edu_2_detail: "Scientific focus on mathematics and physical sciences.",
        
        exp_1_title: "Mathematics Tutor",
        exp_1_org: "Lycée Sacré Cœur",
        exp_1_date: "Sept. 2023 - July 2024",
        exp_1_l1: "Organization of tutoring and academic support sessions.",
        exp_1_l2: "Creation of practical study guides and exercises.",
        exp_1_l3: "Mentoring middle school students.",

        // Projects Section (Index)
        section_projects_tag: "Portfolio",
        section_projects_title: "Engineering Projects",
        section_projects_desc: "Click on each project to view its dedicated individual page.",
        
        proj_1_title: "Sorting Station & Robotic Arm",
        proj_1_location: "IUT de Cachan (94) | 2026",
        proj_1_l1: "Complete system: Zumo Robot (ESP32) + Robotic Arm (WAGO CC100 PLC).",
        proj_1_l2: "Automatic color sorting (I2C U009) & Dynamixel servos (RS485/TTL).",
        proj_1_l3: "KiCad PCB layouts, control cabinet & SolidWorks 3D modeling.",

        proj_2_title: "Gamel Trophy Project: 'La Gamelle' Line Follower",
        proj_2_location: "IUT de Cachan (94) | 2025 - 2026",
        proj_2_l1: "Gamel Trophy: Autonomous robot on black track (~19s homologation).",
        proj_2_l2: "KiCad PCB design: Sensor Board (5x CNY70) & Chopper Board (IRL510).",
        proj_2_l3: "MPLAB XC8: State machine, PD control & 90° shortcut navigation.",
        proj_details_btn: "View details",

        // Skills Section
        section_skills_tag: "Expertise",
        section_skills_title: "Technical Skills",
        section_skills_desc: "Software, programming languages, and engineering CAD tools.",
        filter_all: "All",
        filter_prog: "Programming",
        filter_cad: "CAD / PCB",
        filter_tools: "Software",

        // Languages Section
        section_extra_tag: "Profile",
        section_extra_title: "Languages",
        box_languages: "Languages",

        lang_fr: "French",
        lang_fr_level: "C2 • Bilingual",
        lang_en: "English",
        lang_en_level: "C1 • Fluent",
        lang_es: "Spanish",
        lang_es_level: "Native",
        lang_de: "German",
        lang_de_level: "A2 • Intermediate",

        // Footer
        footer_text: "© 2026 Emmanuel Coignard. All rights reserved.",

        // Standalone Page 1: Triage Station
        triage_title: "Sorting Station & Robotic Arm Conception",
        triage_subtitle: "Complete automated ball sorting system combining Zumo Mobile Robot (ESP32) and Robotic Arm (WAGO CC100 PLC / Dynamixel RS485 Servos)",
        triage_pres_heading: "1. Automated Sorting System Overview",
        triage_about_title: "E&R Project Presentation",
        triage_about_p1: "This Engineering & Research (E&R) project developed at IUT de Cachan (2025/2026) by Emmanuel Coignard's team aims to design an autonomous industrial sorting cell for ping pong balls (red, green, blue). The system features two interconnected sub-units: a Zumo mobile caterpillar robot for transport and an articulated Robotic Arm for picking, color-sorting, and storing.",
        triage_about_p2: "The architecture combines real-time embedded control on ESP32 microcontroller (C++ / PlatformIO) for the mobile robot and a WAGO CC100 industrial PLC connected to an I2C U009 color sensor and Dynamixel industrial servomotors (RS485 to TTL bridge) for the robotic arm.",
        
        triage_gal1_title: "Zumo Mobile Caterpillar Robot",
        triage_gal1_desc: "Caterpillar robot provided by IUT, equipped with 2 H-bridge DC motors, a SolidWorks 3D-printed ball receiver, and CNY70 sensors.",
        triage_gal2_title: "3-Axis Robotic Arm + Gripper",
        triage_gal2_desc: "Articulated arm powered by 3 Dynamixel servomotors and a gripper, sorting balls directly into storage compartments.",
        triage_gal3_title: "Control Cabinet & Wiring",
        triage_gal3_desc: "Integration of electrical enclosure with WAGO CC100 PLC, Schneider breaker, Mean Well 230V/24V/12V/5V converters, and HMI control panel.",
        
        triage_arch_heading: "2. System Architecture, KiCad PCBs & Wiring",
        triage_diag1_title: "Block Diagram - Zumo Robot (ESP32)",
        triage_diag1_desc: "Powered by 4 AA batteries (5VDC), the ESP32 main PCB receives analog signals from 4x CNY70 sensors and drives the H-Bridge via PWM.",
        triage_diag2_title: "Block Diagram - Cabinet & Robotic Arm (WAGO CC100)",
        triage_diag2_desc: "230V AC mains power converted to 24V, 12V, and 5V by Mean Well modules. ESP32 processes I2C U009 color analysis and sends states to WAGO CC100 PLC.",
        triage_kicad1_title: "Zumo ESP32 Main PCB (KiCad)",
        triage_kicad1_desc: "PCB design in KiCad with ESP32 dev board, 7805 voltage regulator, HMI push buttons, potentiometer, and Omnimate connectors.",
        triage_kicad2_title: "Color Sensor Interface PCB (KiCad)",
        triage_kicad2_desc: "PCB designed in KiCad hosting an ESP32 dedicated to I2C color processing and conversion to WAGO PLC inputs.",

        triage_bottom_specs_heading: "3. Technical Specifications & C++ Code",
        triage_spec1_title: "ESP32 Microcontroller & PlatformIO",
        triage_spec1_desc: "Development in VS Code using PlatformIO (Arduino C++ Framework). Autonomous line following algorithm using 4x CNY70 IR sensors and speed control.",
        triage_spec2_title: "3D Printed SolidWorks Ball Receiver",
        triage_spec2_desc: "Designed in SolidWorks and FDM 3D printed ball receiver funnel mounted on the Zumo chassis, featuring an optical entrance sensor.",
        triage_spec3_title: "Dynamixel Industrial Servomotors",
        triage_spec3_desc: "3 serial communication servomotors with RS485-to-TTL bridge driving base rotation, shoulder/elbow elevation, and gripper opening/closing.",
        triage_spec4_title: "Optical Color Discrimination",
        triage_spec4_desc: "Spectral analysis via I2C U009 sensor decoded into 4 logic combinations (No ball = 00, Green = 10, Blue = 01, Red = 11) sent to WAGO CC100 PLC.",
        triage_c_code_title: "Embedded ESP32 / PlatformIO C++ Source Code",

        // Standalone Page 2: Line Follower Robot (Keys & Aliases)
        line_title: "Gamel Trophy Project: 'La Gamelle' Line Follower",
        gamel_title: "Gamel Trophy Project: 'La Gamelle' Line Follower",
        line_subtitle: "Autonomous competition robot designed and manufactured at IUT de Cachan under PIC18F4550 microcontroller",
        gamel_subtitle: "High-speed autonomous mobile robot featuring 5 IR sensors, custom KiCad PCBs, and Proportional-Derivative (PD) control",
        robot_pres_heading: "1. Line Follower Robot Overview & Gallery",
        line_pres_heading: "1. Line Follower Robot Overview & Gallery",
        robot_about_title: "What is 'La Gamelle'?",
        line_about_title: "What is 'La Gamelle'?",
        robot_about_p1: "'La Gamelle' is the nickname given at IUT de Cachan to the autonomous line follower robot designed specifically to compete in the Gamel Trophy (2025/2026). Developed in a team during the GEII degree under the supervision of Mr. Fabien Parrain and Mr. Jean Yves Le Chenadec, this embedded robot's main goal is to navigate a complex track on black carpet following a white line autonomously.",
        line_about_p1: "'La Gamelle' is the nickname given at IUT de Cachan to the autonomous line follower robot designed specifically to compete in the Gamel Trophy (2025/2026). Developed in a team during the GEII degree under the supervision of Mr. Fabien Parrain and Mr. Jean Yves Le Chenadec, this embedded robot's main goal is to navigate a complex track on black carpet following a white line autonomously.",
        robot_about_p2: "The robot features a complete hardware structure including a DC-motorized mobile chassis, LCD interface, 5-channel IR sensor board, limit switch (FDC), safety jack connector, and IRL510 MOSFET motor driver board. During qualification, 'La Gamelle' completed its homologation lap in a remarkable time of approximately 19 seconds.",
        line_about_p2: "The robot features a complete hardware structure including a DC-motorized mobile chassis, LCD interface, 5-channel IR sensor board, limit switch (FDC), safety jack connector, and IRL510 MOSFET motor driver board. During qualification, 'La Gamelle' completed its homologation lap in a remarkable time of approximately 19 seconds.",
        
        hardware_arch_heading: "2. Hardware Architecture & KiCad Schematics",
        line_arch_heading: "2. Hardware Architecture & KiCad Schematics",
        synoptique_heading: "System Architecture Diagram",
        synoptique_title: "Overall Architecture (Synoptic Diagram)",
        synoptique_desc: "The overall architecture links a 12V battery directly powering the chopper board and stepped down to 5V via 7805 regulators for the microcontroller and sensors. The 5 sensors send analog signals (AN1-AN5) to the microcontroller, which generates PWM signals to control motor speeds.",
        
        line_kicad1_title: "Line Sensor Board (KiCad)",
        line_kicad1_desc: "Schematic design in KiCad featuring 5 CNY70 IR sensors, pull-up resistors, and a 7805 voltage regulator.",
        line_kicad2_title: "Power Chopper Board (KiCad)",
        line_kicad2_desc: "Power circuit based on IRL510 MOSFETs allowing precise 12V motor speed control via PWM signals from the microcontroller.",

        bottom_specs_heading: "3. Technical Specifications & Embedded C Code",
        line_bottom_specs_heading: "3. Technical Specifications & Embedded C Code",
        line_spec1_title: "CNY70 Optical IR Sensors",
        line_spec1_desc: "Positioned under the chassis less than 10 mm from the ground. 3 central sensors for continuous line tracking and 2 outer sensors for 90° shortcut detection.",
        line_spec2_title: "PWM Motor Chopper Control",
        line_spec2_desc: "Individual control of both 12V DC motors via pulse-width modulation (PWM) generated under MPLAB XC8.",
        line_spec3_title: "PD Control & Dynamic Normalization",
        line_spec3_desc: "Error calculation, dynamic normalization (0-100), digital variance filtering, and real-time Proportional-Derivative (PD) correction.",
        line_spec4_title: "Intelligent Shortcut Algorithm",
        // Skill Categories Headers
        cat_prog_title: "Programación & Sistemas Embebidos",
        cat_cad_title: "CAD, PCB & Diseño 3D",
        cat_tools_title: "Automatización & Herramientas",
        
        c_code_title: "Official Robot C Code (MPLAB XC8)",
        line_c_code_title: "Official Robot C Code (MPLAB XC8)",
        video_demo_title: "Video Demonstration — Track Homologation Lap (~19s)",
        zumo_showcase_title: "Zumo Mobile Robot (ESP32) & Custom KiCad PCB",
        zumo_showcase_p1: "The Zumo caterpillar robot features a custom KiCad PCB powered by an ESP32 microcontroller, driving optical line following (CNY70), PWM DC motor control, and ball transport using a 3D-printed funnel.",
        zumo_photo_label: "Real Zumo Robot with 3D Funnel",
        pcb_photo_label: "ESP32 PCB Board (KiCad)",
        pcb_sub_desc: "Custom designed and routed for the Zumo chassis"
    }
};

let currentLang = localStorage.getItem('lang') || 'es';

// ══════════════════════════════════════════════════════════════════════════════
// INITIALIZE APP
// ══════════════════════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initSkillFilters();
    initScrollHighlight();
    initMobileMenu();
    initReadingProgress();
    initNavbarShrink();
    initScrollReveal();
    initSkillBarAnimation();
    initFooterYear();
});

// ── THEME ─────────────────────────────────────────────────────────────────────
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            updateThemeIcon(next);
        });
    }
}
function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.innerHTML = theme === 'dark'
        ? '<i class="bi bi-sun-fill"></i>'
        : '<i class="bi bi-moon-stars-fill"></i>';
}

// ── MOBILE MENU ───────────────────────────────────────────────────────────────
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer    = document.getElementById('mobile-nav-drawer');
    if (!toggleBtn || !drawer) return;
    toggleBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('active');
        toggleBtn.setAttribute('aria-expanded', isOpen);
        toggleBtn.querySelector('i').className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
    });
}
function closeMobileNav() {
    const drawer    = document.getElementById('mobile-nav-drawer');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    if (drawer) drawer.classList.remove('active');
    if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        const icon = toggleBtn.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
    }
}

// ── LANGUAGE ──────────────────────────────────────────────────────────────────
function initLanguage() {
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang && translations[lang]) {
                currentLang = lang;
                localStorage.setItem('lang', lang);
                langBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyTranslations(lang);
            }
        });
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    applyTranslations(currentLang);
}

function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.textContent = t[key];
    });
}

// ── SKILLS FILTER ─────────────────────────────────────────────────────────────
function initSkillFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-group-card, .skill-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            skillCards.forEach(card => {
                const show = filter === 'all' || card.getAttribute('data-category') === filter;
                card.style.display = show ? 'block' : 'none';
                // Re-trigger animation for visible cards
                if (show) {
                    card.classList.remove('in-view');
                    requestAnimationFrame(() => card.classList.add('in-view'));
                }
            });
        });
    });
}

// ── READING PROGRESS BAR ──────────────────────────────────────────────────────
function initReadingProgress() {
    const bar = document.getElementById('reading-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop    = window.scrollY;
        const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
        const pct          = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        bar.style.width    = pct + '%';
    }, { passive: true });
}

// ── NAVBAR SHRINK ON SCROLL ───────────────────────────────────────────────────
function initNavbarShrink() {
    const header = document.getElementById('site-header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
}

// ── SCROLL-REVEAL ANIMATION ───────────────────────────────────────────────────
function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal-up');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Fire once
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// ── SKILL BAR ANIMATION ───────────────────────────────────────────────────────
function initSkillBarAnimation() {
    const cards = document.querySelectorAll('.skill-group-card');
    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('in-view', entry.isIntersecting);
        });
    }, { threshold: 0.15 });

    cards.forEach(card => observer.observe(card));
}

// ── ACTIVE NAV LINK ON SCROLL ─────────────────────────────────────────────────
function initScrollHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    if (!sections.length) return;

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            if (window.scrollY >= section.offsetTop - 140) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }, { passive: true });
}

// ── FOOTER YEAR ───────────────────────────────────────────────────────────────
function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
}

// ── COPY TO CLIPBOARD & TOAST ─────────────────────────────────────────────────
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`Copiado: ${text}`);
    }).catch(() => {
        showToast(`Copied: ${text}`);
    });
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${message}`;
    toast.classList.add('show');
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => toast.classList.remove('show'), 3000);
}


