/**
 * UNIVERSITY_ERASMUS_LINKS — MAbroad
 *
 * Mapa de "nombre de universidad tal y como aparece en cities.js" -> URL oficial
 * de la página de Erasmus/Relaciones Internacionales (incoming students) de esa
 * universidad. Para universidades-federación (varias facultades independientes,
 * ej. Universidade de Lisboa, NOVA Lisbon) se usa la página institucional general
 * de Erasmus, salvo que el dato de la universidad ya especifique una facultad
 * concreta, en cuyo caso se enlaza directamente a esa facultad.
 *
 * Fuente: investigación manual por ciudad (ver mejoras_tmate.md, punto 11).
 * Sin entrada aquí (no hay página oficial verificada), la ficha muestra la
 * universidad sin enlace: nunca un buscador ni una URL sin fuente.
 */

export const UNIVERSITY_ERASMUS_LINKS = {
  // ── Bolonia ──────────────────────────────────────────────────────────────
  "Università di Bologna": "https://www.unibo.it/en/study/incoming-outgoing-international-mobility/incoming-exchange-students",
  "Accademia di Belle Arti di Bologna": "https://www.ababo.it/cultural-heritage/erasmus-relazioni-internazionali/incoming-students",

  // ── Milán ────────────────────────────────────────────────────────────────
  "Politecnico di Milano": "https://www.polimi.it/en/campus-e-servizi/international-mobility/exchange-students-incoming",
  "Università degli Studi di Milano": "https://www.unimi.it/en/international/exchange-students/incoming-exchange-students",
  "Bocconi": "https://www.unibocconi.it/en/international-students/incoming-exchange-students",
  "NABA": "https://www.naba.it/en/student-services/erasmus-international-exchange-programmes",

  // ── Roma ─────────────────────────────────────────────────────────────────
  "Sapienza": "https://www.uniroma1.it/en/pagina/students-coming-sapienza",
  "LUISS": "https://www.luiss.it/en/international/incoming-exchange-students/erasmus-and-bilateral-exchanges",
  "Roma Tre": "https://portalestudente.uniroma3.it/en/international-mobility/programma-erasmus-incoming-students-eng/",
  "Università Cattolica": "https://international.unicatt.it/ucscinternational-semester-programs-exchange-program-in-rome",

  // ── Turín ────────────────────────────────────────────────────────────────
  "Università degli Studi di Torino": "https://en.unito.it/international-relations/students-mobility/exchange-students-and-erasmus-mobility",
  "Politecnico di Torino": "https://www.polito.it/en/education/international-students/exchange-students",

  // ── Cracovia ─────────────────────────────────────────────────────────────
  "Jagiellonian University": "https://erasmus.uj.edu.pl/en_GB/incoming/studies",
  "AGH University": "https://www.international.agh.edu.pl/en/exchange",
  "Krakow University of Economics": "https://bpz.uek.krakow.pl/en/incoming-students/",

  // ── Varsovia ─────────────────────────────────────────────────────────────
  "University of Warsaw": "https://bwz.uw.edu.pl/en/frequently-asked-questions/",
  "SGH Warsaw School of Economics": "https://www.sgh.waw.pl/en/nomination-and-application",
  "Warsaw University of Technology": "https://erasmus.pw.edu.pl/erasmusen/Incoming-Students/How-to-apply",

  // ── Budapest ─────────────────────────────────────────────────────────────
  "Corvinus University of Budapest": "https://www.uni-corvinus.hu/post/landing-page/incoming-and-exchange-students/?lang=en",
  "Budapest University of Technology and Economics": "https://nki.bme.hu/node/5990",
  "ELTE": "https://www.elte.hu/en/incoming-mobility/erasmus",

  // ── Praga ────────────────────────────────────────────────────────────────
  "Charles University": "https://cuni.cz/UKEN-145.html",
  "Czech Technical University in Prague": "https://international.cvut.cz/students/incoming-students/erasmus-and-exchange/",
  "Prague University of Economics and Business": "https://exchange.vse.cz/",

  // ── La Haya ──────────────────────────────────────────────────────────────
  "Leiden University": "https://www.student.universiteitleiden.nl/en/vr/incoming-exchange",
  "The Hague University of Applied Sciences": "https://www.thuas.com/programmes/exchange-programmes-other-courses/exchange-programmes",

  // ── Rotterdam ────────────────────────────────────────────────────────────
  "Erasmus University Rotterdam": "https://www.eur.nl/en/education/practical-matters/going-abroad/exchange/come-rotterdam-exchange",
  "Rotterdam University of Applied Sciences": "https://www.rotterdamuas.com/study-information/faq-exchange/incoming-exchange-students/application-process/",

  // ── Múnich ───────────────────────────────────────────────────────────────
  "Ludwig Maximilian University (LMU)": "https://www.lmu.de/en/study/all-degrees-and-programs/programs-for-international-visiting-students/erasmus-and-lmuexchange/",
  "Technical University of Munich (TUM)": "https://www.global.tum.de/en/global/exchange-programs-at-tum/",
  "Munich University of Applied Sciences": "https://hm.edu/internationales/wege_an_die_hm/exchange/index.en.html",

  // ── Berlín ───────────────────────────────────────────────────────────────
  "Freie Universität Berlin": "https://www.fu-berlin.de/en/studium/international/studium_fu/auslandssemester/erasmus_in/infos_incomingstudents/index.html",
  "Humboldt-Universität zu Berlin": "https://www.hu-berlin.de/en/university/international/coming-to-hu/programmes/exchange-semester/information-for-students",
  "TU Berlin": "https://www.tu.berlin/en/international/students-1/international-students/exchange-studies-at-tu-berlin",
  "Berliner Hochschule für Technik (BHT)": "https://www.bht-berlin.de/en/516",

  // ── Lisboa (federación de facultades — páginas institucionales generales) ──
  "Universidade de Lisboa": "https://www.ulisboa.pt/en/info/erasmus",
  "NOVA University Lisbon": "https://www.unl.pt/internacional/mobilidade-internacional/erasmus/",
  "ISCTE": "https://www.iscte-iul.pt/estudantes-incoming",
  "Universidade Católica": "https://www.ucp.pt/international/study-catolica/mobility-students-incoming",

  // ── Oporto ───────────────────────────────────────────────────────────────
  "Universidade do Porto": "https://sigarra.up.pt/up/en/web_base.gera_pagina?p_pagina=incoming%20mobility",
  "Universidade Católica Portuguesa": "https://www.ucp.pt/international/study-catolica/mobility-students-incoming",
  "ISCAP": "https://www.iscap.pt/gri/candidatura/",

  // ── París ────────────────────────────────────────────────────────────────
  "Sorbonne Université": "https://lettres.sorbonne-universite.fr/en/academics/international-exchange-students",
  "Sciences Po": "https://www.sciencespo.fr/en/academics/exchange-programme/coming/",
  "HEC Paris (Jouy-en-Josas)": "https://www.hec.edu/en/exchange-program",
  "Université Paris-Dauphine": "https://dauphine.psl.eu/international/venir-etudier-a-luniversite-paris-dauphine-psl/etudiants-en-echange",

  // ── Londres ──────────────────────────────────────────────────────────────
  "UCL": "https://www.ucl.ac.uk/students/global-opportunities/incoming-exchange-students",
  "King's College London": "https://www.kcl.ac.uk/abroad/study-in-london",
  "LSE": "https://www.lse.ac.uk/study-at-lse/study-abroad/go-lse/inbound-ug/how-to-apply",

  // ── Ámsterdam ────────────────────────────────────────────────────────────
  "University of Amsterdam (UvA)": "https://www.uva.nl/en/education/exchange/exchange.html",
  "Vrije Universiteit Amsterdam": "https://vu.nl/en/education/exchange",
  "Amsterdam University of Applied Sciences": "https://www.amsterdamuas.com/study/education/exchange",

  // ── Viena ────────────────────────────────────────────────────────────────
  "University of Vienna": "https://international.univie.ac.at/en/information-for-incoming-exchange-students",
  "Vienna University of Technology": "https://www.tuwien.at/en/studies/international/incoming-exchange-students/",
  "WU Vienna": "https://www.wu.ac.at/en/programs/international-and-exchange-students/incoming-exchange-students",

  // ── Rosenheim ────────────────────────────────────────────────────────────
  "Technische Hochschule Rosenheim": "https://www.th-rosenheim.de/en/international/incomings/exchange-students",

  // ── Bruselas ─────────────────────────────────────────────────────────────
  "Université Libre de Bruxelles (ULB)": "https://www.ulb.be/en/incoming-mobility/incoming-erasmus-students",
  "VUB": "https://www.vub.be/en/internationalisation-vub/international-relations-what-we-do-how-you-can-reach-us/exchange-erasmus-projects/come-vub-exchange",
  "KU Leuven (campus BXL)": "https://www.kuleuven.be/english/education/student/register/exchange/brussels",

  // ── Estocolmo ────────────────────────────────────────────────────────────
  "KTH Royal Institute of Technology": "https://www.kth.se/en/studies/exchange/exchange-studies-at-kth-1.6519",
  "Stockholms Universitet": "https://www.su.se/english/education/exchange-students",
  "Stockholm School of Economics (SSE)": "https://www.hhs.se/education/exchange/incoming-exchange-students/",

  // ── Copenhague ───────────────────────────────────────────────────────────
  "University of Copenhagen (KU)": "https://studies.ku.dk/study-abroad/exchange/",
  "Copenhagen Business School (CBS)": "https://www.cbs.dk/en/study-programmes/international-students/exchange-students",
  "DTU (Technical University of Denmark)": "https://www.dtu.dk/english/education/incoming-students/exchange",

  // ── Helsinki ─────────────────────────────────────────────────────────────
  "University of Helsinki": "https://www.helsinki.fi/en/admissions-and-education/apply-exchange-and-visiting-studies",
  "Aalto University": "https://www.aalto.fi/en/international-students/incoming-exchange-students",
  "Hanken School of Economics": "https://www.hanken.fi/en/students/international-opportunities/incoming-exchange-students",

  // ── Oslo ─────────────────────────────────────────────────────────────────
  "University of Oslo (UiO)": "https://www.uio.no/english/studies/admission/exchange/",
  "BI Norwegian Business School": "https://www.bi.no/en/programmes-and-individual-courses/exchange-programme/",
  "OsloMet": "https://www.oslomet.no/en/study/admission/admission-international-exchange-students",

  // ── Reikiavik ────────────────────────────────────────────────────────────
  "University of Iceland (Háskóli Íslands)": "https://english.hi.is/study/study-abroad/incoming-exchange-students",
  "Reykjavik University": "https://www.ru.is/en/namid/nemandinn/althjodaskrifstofa",

  // ── Dublín ───────────────────────────────────────────────────────────────
  "Trinity College Dublin (TCD)": "https://www.tcd.ie/global/mobility/inbound/how-to-apply/eu-and-erasmus-exchange/",
  "University College Dublin (UCD)": "https://www.ucd.ie/global/learningabroad/exchanges/inboundexchange-students/",

  // ── Edimburgo ────────────────────────────────────────────────────────────
  "University of Edinburgh": "https://edinburgh-global.ed.ac.uk/study-abroad/study-options/european-exchange",
  "Heriot-Watt University": "https://www.hw.ac.uk/students/manage-your-studies/exchange/incoming-exchange-students",

  // ── Atenas ───────────────────────────────────────────────────────────────
  "National and Kapodistrian University of Athens (NKUA)": "https://en.interel.uoa.gr/erasmus_student_mobility",
  "Athens University of Economics and Business (AUEB)": "https://www.aueb.gr/en/erasmus",

  // ── Zagreb ───────────────────────────────────────────────────────────────
  "University of Zagreb": "https://www.unizg.hr/homepage/international-exchange/exchange-students/",

  // ── Liubliana ────────────────────────────────────────────────────────────
  "University of Ljubljana": "https://www.uni-lj.si/en/study/exchanges/tuji-studenti",

  // ── Tallin ───────────────────────────────────────────────────────────────
  "Tallinn University of Technology (TalTech)": "https://taltech.ee/en/incoming-students",
  "Tallinn University (TLU)": "https://www.tlu.ee/en/exchange",

  // ── Vilna ────────────────────────────────────────────────────────────────
  "Vilnius University (VU)": "https://www.vu.lt/en/admissions/for-exchange-and-visiting-students/how-to-apply",
  "Vilnius Gediminas Technical University (VILNIUS TECH)": "https://vilniustech.lt/en/international-students/exchange-students/",

  // ── Riga ─────────────────────────────────────────────────────────────────
  "University of Latvia (LU)": "https://www.lu.lv/en/admissions/exchange-studies/",
  "Riga Technical University (RTU)": "https://incomingexchange.rtu.lv/",

  // ── Bratislava ───────────────────────────────────────────────────────────
  "Comenius University in Bratislava (UK)": "https://uniba.sk/en/international-relations/eninternational-relationserasmus/incoming-students/",
  "Slovak University of Technology (STU)": "https://www.stuba.sk/en/cooperation/international-activities/exchange-students/application-procedure-for-erasmus-incoming-students",

  // ── Bucarest ─────────────────────────────────────────────────────────────
  "University of Bucharest (UB)": "https://unibuc.ro/international/programul-erasmus/studenti-erasmus/?lang=en",
  "National University of Science and Technology POLITEHNICA Bucharest (UPB)": "https://upb.ro/en/erasmus/students/",

  // ── Sofía ────────────────────────────────────────────────────────────────
  "Sofia University St. Kliment Ohridski": "https://erasmus.uni-sofia.bg/site/income/",
  "Technical University of Sofia (TU-Sofia)": "https://incoming.tu-sofia.bg/",

  // ── Ginebra ──────────────────────────────────────────────────────────────
  "Université de Genève (UNIGE)": "https://www.unige.ch/dase/en/echange/incoming/",
  "HEG Genève": "https://heg.hesge.ch/en/international-relations/incoming-mobility",

  // ── Florencia ────────────────────────────────────────────────────────────
  "Università degli Studi di Firenze": "https://www.unifi.it/en/study-us/university-life/erasmus-and-more/international-mobility/incoming-erasmus-students",
  "Accademia di Belle Arti di Firenze": "https://www.accademia.firenze.it/en/international/erasmus/",

  // ── Hamburgo ─────────────────────────────────────────────────────────────
  "Universität Hamburg": "https://www.uni-hamburg.de/en/internationales/studierende/incoming/austausch-gaststudium/",
  "HafenCity Universität (HCU)": "https://www.hcu-hamburg.de/en/international/incoming-1",
  "Technische Universität Hamburg (TUHH)": "https://www.tuhh.de/tuhh/en/international",

  // ── Gante ────────────────────────────────────────────────────────────────
  "Universiteit Gent (UGent)": "https://www.ugent.be/prospect/en/administration/application/application-exchange",
  "HOGENT": "https://www.hogent.be/en/future-student/exchange-programmes/what-is-an-exchange-student/",
  "Arteveldehogeschool": "https://www.artevelde-uas.be/enrolment/enrolling-exchange-student",

  // ── Venecia ──────────────────────────────────────────────────────────────
  "Università Ca' Foscari Venezia": "https://www.unive.it/pag/12522/",
  "Università Iuav di Venezia": "https://www.iuav.it/it/internazionale/studenti-in-arrivo",

  // ── Lyon ─────────────────────────────────────────────────────────────────
  "Université Lumière Lyon 2": "https://welcome.univ-lyon2.fr/study/courses/exchange-programs/attend-as-an-exchange-student",
  "Université Jean Moulin Lyon 3": "https://www.univ-lyon3.fr/exchange-students",
  "INSA Lyon": "https://www.insa-lyon.fr/en/exchange-students",
  "EM Lyon Business School": "https://em-lyon.com/en/international-experience/incoming-students",

  // ── Colonia ──────────────────────────────────────────────────────────────
  "Universität zu Köln": "https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/international-applications/exchange-students-from-partner-universities",
  "TH Köln": "https://www.th-koeln.de/en/international_office/exchange-students_21380.php",
  "Deutsche Sporthochschule Köln": "https://www.dshs-koeln.de/en/studium/vor-dem-studium/study-at-spoho",

  // ── Lovaina ──────────────────────────────────────────────────────────────
  "KU Leuven": "https://www.kuleuven.be/english/education/student/register/exchange",

  // ── Utrecht ──────────────────────────────────────────────────────────────
  "Universiteit Utrecht": "https://www.uu.nl/en/education/exchange-students",
  "Hogeschool Utrecht (HU)": "https://www.internationalhu.com/admissions-exchange",

  // ── Lund ─────────────────────────────────────────────────────────────────
  "Lund University": "https://www.lunduniversity.lu.se/study/exchange-and-study-abroad/exchange-studies",

  // ── Innsbruck ────────────────────────────────────────────────────────────
  "Universität Innsbruck": "https://www.uibk.ac.at/en/international-relations-office/student-mobility/incoming/",
  "MCI Management Center Innsbruck": "https://www.mci.edu/exchange-incoming",

  // ── Split ────────────────────────────────────────────────────────────────
  "Sveučilište u Splitu (University of Split)": "https://www.unist.hr/erasmus-programme-countries-incoming-students/16549",

  // ── Salónica ─────────────────────────────────────────────────────────────
  "Aristotle University of Thessaloniki": "https://www.auth.gr/en/erasmus-en/",
  "University of Macedonia": "https://www.uom.gr/en/erasmus-office/information-package",

  // ── Nápoles ──────────────────────────────────────────────────────────────
  "Università degli Studi di Napoli Federico II": "https://www.international.unina.it/students/current-students/erasmus/",
  "Università degli Studi di Napoli \"L'Orientale\"": "https://www.unior.it/en/international/international-unior/erasmus/incoming-students",

  // ── Groningen ────────────────────────────────────────────────────────────
  "Rijksuniversiteit Groningen (RUG)": "https://www.rug.nl/education/exchange/?lang=en",
  "Hanze University of Applied Sciences": "https://www.hanze.nl/en/study/studying-at-hanze/exchange-programmes",

  // ── Coimbra ──────────────────────────────────────────────────────────────
  "Universidade de Coimbra": "https://www.uc.pt/en/iru/",
  "Universidade Politécnica de Coimbra": "https://www.ipc.pt/en/internacional/mobilidade-internacional/erasmus-uniao-europeia/incoming/",

  // ── Uppsala ──────────────────────────────────────────────────────────────
  "Uppsala universitet": "https://www.uu.se/en/study/exchange-studies",
  "Sveriges lantbruksuniversitet (SLU)": "https://www.slu.se/en/study/exchange-studies/",

  // ── Friburgo ─────────────────────────────────────────────────────────────
  "Albert-Ludwigs-Universität Freiburg": "https://uni-freiburg.de/internationaloffice/erasmus/studierendenmobilitat-studium-sms-incoming/",
  "Hochschule Furtwangen (campus Friburgo)": "https://www.hs-furtwangen.de/en/study/international/exchange-students",

  // ── Nantes ───────────────────────────────────────────────────────────────
  "Nantes Université": "https://english.univ-nantes.fr/education/admissions/exchange-students",
  "École Centrale de Nantes": "https://www.ec-nantes.fr/english-version/study/exchange-year-semester",
  "Audencia Business School": "https://apply.exchangestudents.audencia.com/",

  // ── Breslavia ────────────────────────────────────────────────────────────
  "Uniwersytet Wrocławski": "https://international.uwr.edu.pl/en/",
  "Politechnika Wrocławska": "https://crm.pwr.edu.pl/en/international-students/exchange-erasmus/incoming",

  // ── Cluj-Napoca ──────────────────────────────────────────────────────────
  "Universitatea Babeș-Bolyai (UBB)": "https://cci.ubbcluj.ro/erasmus/incoming-students/",
  "Universitatea Tehnică din Cluj-Napoca": "https://bri.utcluj.ro/en/erasmus_plus_incoming_students.php",

  // ── Galway ───────────────────────────────────────────────────────────────
  "University of Galway": "https://www.universityofgalway.ie/erasmus-programme/incomingstudents/",
  "Atlantic Technological University (ATU)": "https://www.atu.ie/study/global/erasmus/erasmus-students",

  // ── Lausana ──────────────────────────────────────────────────────────────
  "École Polytechnique Fédérale de Lausanne (EPFL)": "https://www.epfl.ch/education/international/en/coming-to-epfl/semester-courses/",
  "Université de Lausanne (UNIL)": "https://www.unil.ch/unil/en/home/menuinst/etudier/mobilite-et-echange/etudiantes-et-etudiants-internationaux/etudiantes-et-etudiants-d-echange/etudier-a-lunil.html",

  // ── Malmö ────────────────────────────────────────────────────────────────
  "Malmö University": "https://mau.se/en/education/apply-for-exchange-studies/",
  "Lund University (campus cercano)": "https://www.lunduniversity.lu.se/study/exchange-and-study-abroad/exchange-studies",

  // ── Aarhus ───────────────────────────────────────────────────────────────
  "Aarhus Universitet (AU)": "https://international.au.dk/education/admissions/exchange",
  "VIA University College": "https://en.via.dk/programmes/exchange",

  // ── Heidelberg ───────────────────────────────────────────────────────────
  "Ruprecht-Karls-Universität Heidelberg": "https://www.uni-heidelberg.de/en/international-affairs/erasmus/incoming",

  // ── Toulouse ─────────────────────────────────────────────────────────────
  "Université Toulouse Capitole": "https://www.ut-capitole.fr/home/incoming-students/youre-an-exchange-student",
  "Université Toulouse Jean Jaurès": "https://international.univ-tlse2.fr/accueil/formation/etudiant-echange-erasmus-convention-bilaterale",
  "INSA Toulouse": "https://www.insa-toulouse.fr/en/international/",

  // ── Burdeos ──────────────────────────────────────────────────────────────
  "Université de Bordeaux": "https://www.u-bordeaux.fr/en/international/come-to-bordeaux/international-students/exchange-programmes",
  "Sciences Po Bordeaux": "https://www.sciencespobordeaux.fr/en/international-students-and-programs.html",
  "Kedge Business School": "https://student.kedge.edu/exchange-students",

  // ── Palermo ──────────────────────────────────────────────────────────────
  "Università degli Studi di Palermo": "https://www.unipa.it/mobilita/en/incoming-students/incoming-erasmus-and-exchange-students/",

  // ── Gdansk ───────────────────────────────────────────────────────────────
  "Uniwersytet Gdański": "https://en.ug.edu.pl/incoming-students/erasmus-2021-2027/erasmus-incoming-students",
  "Politechnika Gdańska": "https://pg.edu.pl/en/students/international-mobility/erasmus-incoming-students",

  // ── Nicosia ──────────────────────────────────────────────────────────────
  "University of Cyprus": "https://www.ucy.ac.cy/ir/mobility/erasmus/studies-incoming-er/?lang=en",
  "University of Nicosia": "https://www.unic.ac.cy/erasmus/study-mobility-incoming-mobility/",

  // ── La Valeta ────────────────────────────────────────────────────────────
  "University of Malta": "https://www.um.edu.mt/studentlife/internationalopportunities/erasmus/incoming/",

  // ── Zúrich ───────────────────────────────────────────────────────────────
  "ETH Zürich": "https://ethz.ch/en/studies/non-degree-courses/exchange.html",
  "Universität Zürich (UZH)": "https://www.internationals.uzh.ch/en.html",

  // ── Brno ─────────────────────────────────────────────────────────────────
  "Masarykova univerzita (Masaryk University)": "https://exchange.muni.cz/student-from-abroad.html",
  "Vysoké učení technické v Brně (VUT)": "https://www.vut.cz/en/international/short",

  // ── Estrasburgo ──────────────────────────────────────────────────────────
  "Université de Strasbourg": "https://international-welcome.unistra.fr/apply-to-the-university-of-strasbourg/courses-of-the-university-of-strasbourg-1/translate-to-english-la-mobilite-erasmus/",
  "Sciences Po Strasbourg": "https://www.sciencespo-strasbourg.fr/en/international/come-and-study-at-sciences-po-strasbourg/",

  // ── Montpellier ──────────────────────────────────────────────────────────
  "Université de Montpellier": "https://www.umontpellier.fr/en/international/etudier-a-letranger/venir-etudier-a-luniversite-de-montpellier",
  "Université de Montpellier Paul-Valéry": "https://www.univ-montp3.fr/en/oaspace-0/application-programme-or-agreement/erasmus-and-mic",

  // ── Marsella ─────────────────────────────────────────────────────────────
  "Aix-Marseille Université": "https://www.univ-amu.fr/en/international-students/international-students-exchange",

  // ── Lille ────────────────────────────────────────────────────────────────
  "Université de Lille": "https://international.univ-lille.fr/en/come-to-the-university-of-lille/i-am-a-student/as-part-of-an-exchange-programme",
  "Sciences Po Lille": "https://sciencespo-lille.eu/international/mobilite-etudiante-entrante/",
  "EDHEC Business School": "https://www.edhec.edu/en/student-experience/international-experience/studying-abroad",

  // ── Dresde ───────────────────────────────────────────────────────────────
  "Technische Universität Dresden (TU Dresden)": "https://tu-dresden.de/studium/vor-dem-studium/internationales/austauschprogramme?set_language=en",

  // ── Leipzig ──────────────────────────────────────────────────────────────
  "Universität Leipzig": "https://www.uni-leipzig.de/en/international/studying-at-leipzig-university/application-and-preparing-to-study/exchange-students",
  "HTWK Leipzig": "https://www.htwk-leipzig.de/en/en-international/coming-to-htwk-leipzig/international-non-degree-students",

  // ── Tubinga ──────────────────────────────────────────────────────────────
  "Eberhard Karls Universität Tübingen": "https://uni-tuebingen.de/international/studierende-aus-dem-ausland/erasmus-und-austausch-nach-tuebingen/",

  // ── Poznan ───────────────────────────────────────────────────────────────
  "Uniwersytet im. Adama Mickiewicza (UAM)": "https://erasmus.amu.edu.pl/en/incoming-students2",
  "Poznań University of Technology": "https://put.poznan.pl/en/erasmus-incoming",

  // ── Katowice ─────────────────────────────────────────────────────────────
  "Uniwersytet Śląski (Universidad de Silesia)": "https://erasmus.us.edu.pl/exchange-students/",
  "Politechnika Śląska (cercana, en Gliwice)": "https://www.polsl.pl/rn3-1-dwz-swm/en/",

  // ── Braga ────────────────────────────────────────────────────────────────
  "Universidade do Minho": "https://www.uminho.pt/EN/education/support-for-students/international-relations-services/Incoming",

  // ── Bari ─────────────────────────────────────────────────────────────────
  "Università degli Studi di Bari Aldo Moro": "https://www.uniba.it/it/internazionale/incoming-mobility/students",
  "Politecnico di Bari": "https://www.poliba.it/en/studyngpoliba-intern-students",

  // ── Padua ────────────────────────────────────────────────────────────────
  "Università degli Studi di Padova": "https://www.unipd.it/en/erasmus-studio-semp",

  // ── Génova ───────────────────────────────────────────────────────────────
  "Università di Genova": "https://unige.it/en/internazionale/incoming",

  // ── Perugia ──────────────────────────────────────────────────────────────
  "Università degli Studi di Perugia": "https://www.unipg.it/en/international-students/incoming-exchange-students",
  "Università per Stranieri di Perugia": "https://www.unistrapg.it/en/international-mobility/incoming-mobility",

  // ── Mánchester ───────────────────────────────────────────────────────────
  "University of Manchester": "https://www.manchester.ac.uk/study/international/study-abroad-exchange/",
  "Manchester Metropolitan University": "https://www.mmu.ac.uk/study/international/exchange-to-manchester-met",

  // ── Glasgow ──────────────────────────────────────────────────────────────
  "University of Glasgow": "https://www.gla.ac.uk/study/visiting/studyabroadexchange/internationalexchange/",
  "University of Strathclyde": "https://www.strath.ac.uk/studywithus/studyabroad/comingtostrathclyde/incomingexchangepartnerserasmus/",

  // ── Bristol ──────────────────────────────────────────────────────────────
  "University of Bristol": "https://www.bristol.ac.uk/centre-for-study-abroad/inbound/study-abroad-programmes-at-bristol/",
  "University of the West of England (UWE)": "https://www.uwe.ac.uk/study/international-study-exchange",

  // ── Basilea ──────────────────────────────────────────────────────────────
  "Universität Basel": "https://www.unibas.ch/en/Studies/In-My-Studies/Mobility/Mobility-Europe/Swiss-European-Mobility-Program.html",

  // ── Berna ────────────────────────────────────────────────────────────────
  "Universität Bern": "https://www.unibe.ch/studies/mobility/incoming/index_eng.html",

  // ── Estambul ─────────────────────────────────────────────────────────────
  "Boğaziçi University": "https://intl.bogazici.edu.tr/?q=incoming-students",
  "İstanbul Ticaret Üniversitesi": "https://erasmus.ticaret.edu.tr/en/",
  "Doğuş Üniversitesi": "https://www.dogus.edu.tr/en/international/erasmus-exchange-program/erasmus-student-mobility/learning-mobility/incoming-student-mobility",
  "Istanbul Technical University": "https://erasmus.itu.edu.tr/en",

  // ── Pisa ─────────────────────────────────────────────────────────────────
  "Università di Pisa": "https://www.unipi.it/en/international-students/erasmus-incoming/",
  "Scuola Normale Superiore": "https://www.sns.it/en/soggiorni-e-tirocini-dallestero",

  // ── Siena ────────────────────────────────────────────────────────────────
  "Università degli Studi di Siena": "https://en.unisi.it/international/international-exchange-students",
  "Università per Stranieri di Siena": "https://www.unistrasi.it/1/582/7101/Incoming_International_Students.htm",

  // ── Trieste ──────────────────────────────────────────────────────────────
  "Università degli Studi di Trieste": "https://amm.units.it/en/international-mobility/destination-units/incoming-students",

  // ── Parma ────────────────────────────────────────────────────────────────
  "Università di Parma": "https://www.unipr.it/en/erasmus-and-international-home",

  // ── Bérgamo ──────────────────────────────────────────────────────────────
  "Università degli Studi di Bergamo": "https://en.unibg.it/global/students-exchange/erasmus-incoming-students",

  // ── Ferrara ──────────────────────────────────────────────────────────────
  "Università degli Studi di Ferrara": "https://www.unife.it/en/come-to-study/exchange-students",

  // ── Urbino ───────────────────────────────────────────────────────────────
  "Università degli Studi di Urbino Carlo Bo": "https://www.uniurb.it/international/mobility-coming-to-urbino/students",

  // ── Lecce ────────────────────────────────────────────────────────────────
  "Università del Salento": "https://international.unisalento.it/mobility/erasmus-plus-study",

  // ── Catania ──────────────────────────────────────────────────────────────
  "Università di Catania": "https://www.unict.it/en/international/erasmus-study-students",

  // ── Cagliari ─────────────────────────────────────────────────────────────
  "Università degli Studi di Cagliari": "https://en.unica.it/en/international/studying-unica/erasmus-unica",

  // ── Maastricht ───────────────────────────────────────────────────────────
  "Maastricht University": "https://www.maastrichtuniversity.nl/education/exchange",

  // ── Grenoble ─────────────────────────────────────────────────────────────
  "Université Grenoble Alpes": "https://international.univ-grenoble-alpes.fr/come-to-uga/exchange-programs/come-on-exchange/come-on-exchange-784754.kjsp",
  "Grenoble INP": "https://www.grenoble-inp.fr/en/academics/you-are-an-exchange-or-double-degree-student",

  // ── Verona ───────────────────────────────────────────────────────────────
  "Università di Verona": "https://www.univr.it/en/our-services/incoming-students-and-staff/exchange-students",

  // ── Gotemburgo ───────────────────────────────────────────────────────────
  "University of Gothenburg": "https://www.gu.se/en/study-in-gothenburg/incoming-exchange-student",
  "Chalmers University of Technology": "https://www.chalmers.se/en/education/new-student/incoming-exchange-student/",

  // ── Liverpool ────────────────────────────────────────────────────────────
  "University of Liverpool": "https://www.liverpool.ac.uk/global-opportunities/visiting-students/",
  "Liverpool John Moores University": "https://www.ljmu.ac.uk/international/thinking-of-applying/exchange-study-abroad-students",

  // ── Leeds ────────────────────────────────────────────────────────────────
  "University of Leeds": "https://www.leeds.ac.uk/international-exchange-and-study-abroad",
  "Leeds Beckett University": "https://www.leedsbeckett.ac.uk/study-abroad/visiting-students/",

  // ── Turku ────────────────────────────────────────────────────────────────
  "University of Turku": "https://www.utu.fi/en/study-at-utu/exchange-studies",
  "Åbo Akademi University": "https://www.abo.fi/en/study/study-abroad/exchange-students/",

  // ── Rennes ───────────────────────────────────────────────────────────────
  "Université de Rennes": "https://www.univ-rennes.fr/en/studying-university-rennes-exchange-student",
  "Sciences Po Rennes": "https://www.sciencespo-rennes.fr/en/international/incoming-international-students",

  // ── Pécs ─────────────────────────────────────────────────────────────────
  "University of Pécs": "https://international.pte.hu/mobility-programs/student-exchange/information-incoming-exchange-students",

  // ── Kaunas ───────────────────────────────────────────────────────────────
  "Vytautas Magnus University": "https://www.vdu.lt/en/international-cooperation/for-students/erasmus-exchange-studies/incoming-students/",
  "Kaunas University of Technology": "https://admissions.ktu.edu/exchange-students/",

  // ── São Paulo ────────────────────────────────────────────────────────────
  "Universidade de São Paulo (USP)": "https://internationaloffice.usp.br/new/en/incoming/",
  "Pontifícia Universidade Católica de São Paulo (PUC-SP)": "https://www.pucsp.br/arii/study-puc-sp",
  "Fundação Getulio Vargas (FGV)": "https://dint.fgv.br/en",
  "Universidade Presbiteriana Mackenzie": "https://www.mackenzie.br/en/universidade/coi/study-at-upm/incoming-students/undergraduate",

  // ── Río de Janeiro ───────────────────────────────────────────────────────
  "Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio)": "https://www.puc-rio.br/ensinopesq/ccci/incoming/students.html",
  "Universidade Federal do Rio de Janeiro (UFRJ)": "https://internacional.ufrj.br/en/study-at-ufrj/incoming-mobility/",
  "Universidade do Estado do Rio de Janeiro (UERJ)": "https://www.dircint.uerj.br/mobilidade/alunos-estrangeiros/graduacao/regular",

  // ── Florianópolis ────────────────────────────────────────────────────────
  "Universidade Federal de Santa Catarina (UFSC)": "https://sinter.ufsc.br/incoming/informacoes-gerais-para-intercambistas/?lang=en",
  "Universidade do Estado de Santa Catarina (UDESC)": "https://www.udesc.br/international/exchangeprograms",

  // ── Cartagena de Indias ──────────────────────────────────────────────────
  "Universidad Tecnológica de Bolívar (UTB)": "https://www.utb.edu.co/utb-global/international-students/exchange-semester-in-utb/",
  "Universidad Jorge Tadeo Lozano (sede Caribe)": "https://www.utadeo.edu.co/es/link/cooperacion-nacional-e-internacional-national-and-international-affairs/93196/international-students",

  // ── Nueva York ───────────────────────────────────────────────────────────
  "Columbia University": "https://global.undergrad.columbia.edu/content/incoming-exchange",
  "New York University (NYU)": "https://www.nyu.edu/academics/studying-abroad/exchange/internationalexchange.html",
  "The New School": "https://apply.newschool.edu/portal/exchange",
  "Mercy University": "https://mercy.edu/student-support/international-student-services/short-term-non-degree-exchange-students",

  // ── Boston ───────────────────────────────────────────────────────────────
  "Boston University": "https://www.bu.edu/abroad/for-exchange-students-coming-to-bu/",
  "University of California San Diego (UCSD)": "https://global.ucsd.edu/programs-partnerships/global-exchange-programs/gep-inbound.html",
  "University of San Diego (USD)": "https://www.sandiego.edu/international/oiss/newly-admitted/exchange-students.php",
  "San Diego State University (SDSU)": "https://www.sdsu.edu/international-student-center/advising-info-for/j-1-exchange-students",
  "University of Washington (UW)": "https://www.washington.edu/studyabroad/visitingexchange/",
  "Seattle University": "https://www.seattleu.edu/isc/inbound-exchange/",
  "University of Texas at Austin (UT Austin)": "https://global.utexas.edu/isss/advising-services/student-exchange-program/exchange-program-application-process",
  "St. Edward's University": "https://www.stedwards.edu/academics/student-success/international-students/exchange-students",
  "Georgetown University": "https://studyabroad.georgetown.edu/exchange/",
  "American University": "https://www.american.edu/abroadatau/",
  "George Washington University (GWU)": "https://studyabroad.gwu.edu/inbound-exchange-programs",
  "Northeastern University": "https://geo.northeastern.edu/programs/incoming-exchange-program/",
  "University of Massachusetts Boston": "https://www.umb.edu/academics/global-programs/international-exchange-students/",
  "Boston College": "https://www.bc.edu/bc-web/sites/global-engagement/sites/office-of-global-education/exchange-students.html",

  // ── Chicago ──────────────────────────────────────────────────────────────
  "University of Chicago": "https://college.uchicago.edu/international-partnerships",
  "Loyola University Chicago": "https://www.luc.edu/globalengagement/exchangeresourcecenter/applytoloyola/",
  "Northwestern University": "https://www.northwestern.edu/abroad/visiting-students/",
  "DePaul University": "https://www.depaul.edu/admission/international-admission/visiting-international-students",
  "University of Illinois Chicago (UIC)": "https://ois.uic.edu/programs/uic-exchange/",

  // ── Los Ángeles ──────────────────────────────────────────────────────────
  "University of Southern California (USC)": "https://dornsife.usc.edu/overseas-studies/incoming-exchange/",
  "University of California, Los Angeles (UCLA)": "https://ieo.ucla.edu/exchange/inbound-students/",
  "Loyola Marymount University": "https://studentaffairs.lmu.edu/community/officeforinternationalstudentsandscholars/internationalstudents/exchangestudents/",

  // ── San Francisco ────────────────────────────────────────────────────────
  "University of San Francisco (USF)": "https://usfca-cge.terradotta.com/index.cfm?FuseAction=Programs.ViewProgram&Program_ID=10114",
  "San Francisco State University": "https://www.sfsu.edu/departments/international-education/j-1-exchange-visitors",
  "University of California, Berkeley": "https://studyabroad.berkeley.edu/visiting-exchange-student",

  // ── Lima ─────────────────────────────────────────────────────────────────
  "Pontificia Universidad Católica del Perú (PUCP)": "https://internacional.pucp.edu.pe/estudiantes-internacionales-2/estudia-en-la-pucp/",
  "Universidad Antonio Ruiz de Montoya (UARM)": "https://www.uarm.edu.pe/relaciones-institucionales/movilidad-entrante-incoming/",
  "Universidad de Lima": "https://www.ulima.edu.pe/en/internacional/para-alumnos-extranjeros",
  "Universidad Católica Boliviana \"San Pablo\"": "https://internacional.ucb.edu.bo/programa-de-movilidad-estudiantil/movilidad-estudiantil-entrante/",
  "Universidad La Salle Boliviana": "https://ulasalle.edu.bo/desarrollo-humano/intercambios/",
  "Universidad del Pacífico": "https://incoming.up.edu.pe",
  "Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)": "https://octi.unsaac.edu.pe/movilidad-entrante-2/",

  // ── Ciudad de Panamá ─────────────────────────────────────────────────────
  "Universidad Tecnológica de Panamá (UTP)": "https://utp.ac.pa/movilidad-internacional-del-exterior-hacia-la-utp-estudiantes",
  "Universidad Católica de Córdoba (UCC)": "https://www.ucc.edu.ar/intercambio",
  "Universidad Nacional de Córdoba (UNC)": "https://estudiantes.internacionales.unc.edu.ar/",
  "Pontificia Universidad Católica Argentina (UCA)": "https://uca.edu.ar/en/uca-internacional/study-at-uca",
  "Universidad de San Andrés": "https://www.udesa.edu.ar/exchange",
  "Universidad Nacional de las Artes (UNA)": "https://una.edu.ar/contenidos/estudiantes-internacionales-international-students_13841",
  "Universidad del Salvador (USAL)": "https://www.usal.edu.ar/internacional/estudiantes-internacionales/",
  "Universidad Rafael Landívar (URL)": "https://principal.url.edu.gt/intercambios-para-extranjeros/",

  // ── San José ─────────────────────────────────────────────────────────────
  "Universidad de Costa Rica (UCR)": "https://oaice.ucr.ac.cr/informacion-para-estudiantes-internacionales",
  "Universidad Nacional de Asunción (UNA)": "https://relacionesinternacionales.una.py/guia-del-extranjero/",
  "Universidad Americana": "https://internacional.americana.edu.py/movilidad-entrante/",
  "Pontificia Universidad Católica Madre y Maestra (PUCMM)": "https://internacional.pucmm.edu.do/estudiantes-internacionales/programa-intercambio/",
  "Universidad Iberoamericana (UNIBE)": "https://www.unibe.edu.do/vinculacion-e-internacionalizacion/u-go/movilidad-entrante-u-go-incoming/",
  "Instituto Tecnológico de Santo Domingo (INTEC)": "https://movilidad.intec.edu.do/estudiante-entrante/",
  "Universidad Latinoamericana de Ciencia y Tecnología (ULACIT)": "https://ulacit.ac.cr/ulacit-global/international-students/student-support-health-insurance-visa-practical-information/",
  "Universidad Latina de Costa Rica": "https://ulatina.ac.cr/internacionalidad",
  "Universidad Veritas": "https://veritas.lcieducation.com/en/study-abroad",

  // ── Montevideo ───────────────────────────────────────────────────────────
  "Universidad Católica del Uruguay (UCU)": "https://www.ucu.edu.uy/categoria/Estudiantes-de-intercambio-687",
  "Universidad de la República (UdelaR)": "https://udelar.edu.uy/internacionales/movilidad-por-convenio/",
  "Universidad ORT Uruguay": "https://www.ort.edu.uy/en/international-office/study-in-uruguay/student-exchange",
  "Universidad Alberto Hurtado": "https://internacional.uahurtado.cl/in-exchange-program/",
  "Universidad Adolfo Ibáñez": "https://www.uai.cl/internacional/soy-estudiante-internacional/te-interesa-la-uai",
  "Pontificia Universidad Católica de Chile (UC)": "https://internacionalizacion.uc.cl/en/come-to-uc/exchange/",
  "Universidad Mayor": "https://rrii.umayor.cl/estudiantes-extranjeros",
  "Universidad Diego Portales": "https://internacional.udp.cl/en/movilidad-internacional/estudiantes-internacionales/intercambio-semestral/",
  "Universidad Autónoma de Chile": "https://www.uautonoma.cl/internacional/soy-estudiante-extranjero/",
  "Universidad Centroamericana \"José Simeón Cañas\" (UCA)": "https://www.uca.edu.sv/dric/estudiantes-internacionales",
  "Universidad Dr. José Matías Delgado": "https://ujmd.edu.sv/Internacionalizacion/",
  "Universidad de Montevideo": "https://www.um.edu.uy/international",

  // ── Quito ────────────────────────────────────────────────────────────────
  "Universidad San Francisco de Quito (USFQ)": "https://www.usfq.edu.ec/en/global-usfq/study-usfq",
  "Universidad de los Andes": "https://www.uniandes.edu.co/internacionalizacion/es/estudiantes-entrantes",
  "Universidad de Cartagena": "https://www.unicartagena.edu.co/internacional/movilidad-entrante",
  "Universidad EAFIT": "https://www.eafit.edu.co/internacionalizacion/international-exchange-students",
  "Universidad Pontificia Bolivariana (UPB)": "https://www.upb.edu.co/es/intercambio/quiero-ser-upb/semestre-intercambio",
  "Universidad de Antioquia": "https://www.udea.edu.co/wps/portal/udea/web/inicio/internacional/movilidad-nacional-internacional/extranjeros-universidad",
  "Universidad Externado de Colombia": "https://www.uexternado.edu.co/international/movilidad-entrante/",
  "Universidad del Rosario": "https://urosario.edu.co/en/ur-international/exchange-student/international-student/exchange-program",
  "Universidad de las Américas (UDLA)": "https://www.udla.edu.ec/en/centro-internacional/estudia-un-semestre-en-udla/",
  "Pontificia Universidad Católica del Ecuador (PUCE)": "https://www.puce.edu.ec/internacionalizacion-universitaria/estudiantes-internacionales/",

  // ── Miami ────────────────────────────────────────────────────────────────
  "University of Miami": "https://studyabroad.miami.edu/students/incoming-exchange-students/index.html",
  "Florida International University (FIU)": "https://studyabroad.fiu.edu/incoming-exchange-students/",
  "Loyola University New Orleans": "https://cie.loyno.edu/exchange-students",
  "LSU New Orleans (antes UNO)": "https://www.lsuneworleans.edu/studyabroad/isep/incoming-students",
  "Tulane University": "https://cge.tulane.edu/our-students/exchange-students-0",

  // ── Toronto ──────────────────────────────────────────────────────────────
  "University of Toronto": "https://learningabroad.utoronto.ca/inbound-visiting/",
  "Centennial College": "https://ge.centennialcollege.ca/index.cfm?FuseAction=Abroad.ViewLink&Link_ID=FECCA595-F673-84E3-BC1F68113EB56716&Parent_ID=0",
  "Toronto Metropolitan University (TMU)": "https://www.torontomu.ca/global-learning/incoming-students/inbound-exchange/",
  "York University": "https://www.yorku.ca/international/global-learning/incoming-academic-exchange/",

  // ── Vancouver ────────────────────────────────────────────────────────────
  "University of British Columbia (UBC)": "https://goglobal.ubc.ca/go-global/coming-ubc/coming-ubc-exchange",
  "Simon Fraser University (SFU)": "https://www.sfu.ca/students/exchange.html",
  "Université Laval": "https://www.ulaval.ca/en/admission/prepare-your-application/exchange-students",
  "University of Ottawa": "https://www.uottawa.ca/study/international-experience/incoming-exchanges",
  "Carleton University": "https://carleton.ca/go-isso/incoming-student-exchange-program/",
  "British Columbia Institute of Technology (BCIT)": "https://www.bcit.ca/international-mobility/inbound-programs/incoming-exchange-students/",

  // ── Montreal ─────────────────────────────────────────────────────────────
  "McGill University": "https://www.mcgill.ca/mcgillabroad/come-mcgill/request-exchange",
  "Université de Montréal": "https://international.umontreal.ca/english/international-students/student-exchange-program/",
  "Concordia University": "https://www.concordia.ca/international/students-from-abroad/inbound-exchange.html",
  "UQAM": "https://sri.uqam.ca/services-offerts/accompagnement-des-etudiants-internationaux-pour-un-programme-d-echange-avec-l-uqam/",

  // ── Ciudad de México ─────────────────────────────────────────────────────
  "UNAM (Universidad Nacional Autónoma de México)": "https://www.unaminternacional.unam.mx/en/movilidad/entrante",
  "Tecnológico de Monterrey (Campus CDMX)": "https://studyinmexico.tec.mx/en/campus-ciudad-de-mexico",
  "ITAM": "https://intercambio.itam.mx/en/international-office",
  "Universidad Iberoamericana": "https://internacional.ibero.mx/en/incoming-students/",
  "Tecnológico de Monterrey (ITESM)": "https://studyinmexico.tec.mx/en",
  "Universidad de Monterrey (UDEM)": "https://www.udem.edu.mx/en/study/udem-for-one-semester",
  "Universidad Autónoma de Nuevo León (UANL)": "https://www.uanl.mx/en/tramites/intercambio-de-estudiantes-extranjeros-en-la-uanl/",

  // ── Guadalajara ──────────────────────────────────────────────────────────
  "Universidad de Guadalajara (UDG)": "https://ci.cgai.udg.mx/en/estudiantes/externos",
  "ITESO – Universidad Jesuita de Guadalajara": "https://www.iteso.mx/web/internacional/visiting_students",
  "Tecnológico de Monterrey, Campus Guadalajara": "https://studyinmexico.tec.mx/en/campus-guadalajara",

  // ── Tandas Loyola A ─────────────────────────────────────
  "Università degli Studi della Campania Luigi Vanvitelli": "https://www.unicampania.it/index.php/international/international-students",
  "Universidade da Beira Interior": "https://www.ubi.pt/Entidade/incoming_erasmus_studies",
  "Università della Calabria": "https://www.unical.it/internazionale/intenational-students/incoming-students-erasmus-plus/",
  "Università degli Studi di Modena e Reggio Emilia": "https://www.unimore.it/en/internationalisation/incoming-erasmus",
  "Università degli Studi di Trento": "https://www.unitn.it/en/international/coming-unitrento/exchange-student",

  // ── Tandas Loyola B ─────────────────────────────────────
  // Página de entrantes Erasmus+ (UE) de la UniPV, comprobada el 26-11-2026.
  "Università degli Studi di Pavia": "https://en.unipv.it/en/international/study-pavia/exchange-student/study/erasmus-eu-students",
  "Northumbria University": "https://www.northumbria.ac.uk/international/incoming-students/i-am-an-erasmus-student/",
  "Thomas More": "https://www.thomasmore.be/en/exchange-programmes",
  "Hochschule Rhein-Waal": "https://www.hochschule-rhein-waal.de/en/study/during-your-studies/semester-abroad/a-semester-with-us",
  "Newcastle University": "https://www.ncl.ac.uk/mobility/study-abroad-in-newcastle/join-us-on-an-exchange-programme/",
  // Página general de entrantes de KU Leuven: el campus de Geel se elige en su selector.
  "KU Leuven Campus Geel": "https://www.kuleuven.be/english/education/student/register/exchange",
  // Universidade Politécnica de Bragança: ipb.pt redirige a unipb.pt y no se ha localizado su página
  // de entrantes (15-11-2026). 26-11-2026: portal3.ipb.pt rechaza la conexión y unipb.pt solo se carga
  // con JavaScript; sigue sin enlace hasta confirmar una página oficial.

  // ── Fase 2 Loyola, tanda 1 ─────────────────────────────
  "Università degli Studi del Molise": "https://www.unimol.it/english/?p=867",
  "Università degli Studi di Salerno": "https://web.unisa.it/en/international/incoming-mobility/students-opportunities",
  // Página de la UCO de 2019-20: se usa solo como enlace a la oficina de entrantes.
  "Université Catholique de l'Ouest": "https://www.uco.fr/en/node/525",
  "Saxion": "https://www.saxion.edu/studying-in-the-netherlands/application/exchange",
  "PFH Private Hochschule Göttingen": "https://www.pfh.de/en/international-exchange-students",
  "Syddansk Universitet": "https://www.sdu.dk/en/uddannelse/exchange/apply",
  "Universiteti i Evropës Juglindore": "https://seeu.edu.mk/en/current-students/international-relation/incoming-students-staff",
  "Instituto Politécnico de Santarém": "https://www.ipsantarem.pt/en/internacionalizacao/erasmus/",
  "Leuphana Universität Lüneburg": "https://www.leuphana.de/en/international-center",
  "Universität Erfurt": "https://www.uni-erfurt.de/en/international/incoming/exchange-studies/study-programmes-and-application",

  // ── Fase 2 Loyola, tanda 5 ─────────────────────────────
  "Universiteit Hasselt": "https://www.uhasselt.be/en/international/from-abroad/exchange-students",
  "Université de Namur": "https://www.unamur.be/en/international/mobility/in/exchange-students/administrative-procedure",
  "University of Limassol": "https://www.uol.ac.cy/en/mobility/",
  "Roskilde Universitet": "https://ruc.dk/en/node/899",
  "Slovenská poľnohospodárska univerzita v Nitre": "https://contao.uniag.sk/en/student-mobility/",
  "Prešovská univerzita v Prešove": "https://www.unipo.sk/taxonomy/term/60950",
  "Savonia University of Applied Sciences": "https://www.savonia.fi/en/study-with-us/studies/exchange-studies/",
  "Lapland University of Applied Sciences": "https://lapinamk.fi/en/studies/exchange-students/",
  "Clermont School of Business": "https://www.clermont-sb.fr/en/etudiant-etranger/",
  "EM Normandie Business School": "https://en.em-normandie.com/internationally-recognised-business-school/international-students",

  // ── Fase 2 Loyola, tanda 6 ─────────────────────────────
  "NEOMA Business School": "https://neoma-bs.com/welcome-to-neoma",
  "Mary Immaculate College": "https://www.mic.ul.ie/ga/node/237",
  "South East Technological University": "https://www.setu.ie/global/global-mobility/erasmus-and-non-eu-exchange/erasmus-incoming-students/general-information",
  "Fontys University of Applied Sciences": "https://www.fontys.nl/en/Study-at-Fontys/Exchange-programmes/How-to-apply-as-an-exchange-student.htm",
  "Windesheim University of Applied Sciences": "https://windesheim.com/study-programmes/exchange-programmes/application-information",
  "Politechnika Rzeszowska": "https://dwm.prz.edu.pl/en/erasmus/erasmus/student",
  "Universidade Politécnica de Viseu": "https://univiseu.pt/en/?p=57454",
  "Univerzita Palackého v Olomouci": "https://international.upol.cz/en/exchange-programmes/im-an-exchange-student/study/erasmus-europe/",
  "Örebro universitet": "https://oru.se/exchange",
  "Högskolan Väst": "https://www.hv.se/en/education/exchange-studies",

  // ── Fase 2 Loyola, tanda 7 ─────────────────────────────
  "Aberystwyth University": "https://aber.ac.uk/en/study-with-us/global-opportunities/study-at-aberystwyth/exchange-at-aber/",
  "University of Bradford": "https://bradford.ac.uk/study/abroad/incoming-students",
  "University of Hertfordshire": "https://herts.ac.uk/international/global-study-opportunities/study-abroad-and-semester-exchange/inbound-study-abroad",
  "University of Leicester": "https://le.ac.uk/cite/study-abroad-unit/incoming/studying",
  "University of Portsmouth": "https://www.port.ac.uk/study/exchanges-and-study-abroad/exchange-inbound-students-1",
  "Universidade de Fortaleza (UNIFOR)": "https://www.unifor.br/en/english",
  "Pontificia Universidad Javeriana Cali": "https://www.javerianacali.edu.co/relaciones-internacionales/soy-internacional/semestre-academico-internacional-SAI",
  "Universidad Iberoamericana León": "https://www.iberoleon.mx/intercambios",

  // ── Fase 2 Loyola, tanda 8 ─────────────────────────────
  "Universidad Iberoamericana Tijuana": "https://tijuana.ibero.mx/intercambios-visitantes",
  "Canisius University": "https://www.canisius.edu/student-experience/global-education/exchange-visiting-student-information",
  "Xavier University": "https://www.xavier.edu/international-admission/applications-and-requirements/exchange/",
  "Gannon University": "https://ww4.gannon.edu/Academic-Offerings/Special-Programs/Learning-Abroad/Spend-a-Semester-at-Gannon",
  "University of Michigan-Flint": "https://www.umflint.edu/cge/exchange-hosted-student-resources/",
  "University of North Florida": "https://www.unf.edu/intlctr/international-students/exchange-fact-sheet.html",
  "Texas A&M International University": "https://www.tamiu.edu/international/exchangeapplication.shtml",
  "Commonwealth University of Pennsylvania": "https://commonwealthu.edu/offices-directory/global-engagement",
  "Marquette University": "https://studyabroad.marquette.edu/?go=incoming",

  // ── Fase 2 Loyola, tanda 4 ─────────────────────────────
  "Constructor University Bremen": "https://constructor.university/student-life/study-abroad/incoming-students",
  "Philosophisch-Theologische Hochschule Sankt Georgen Frankfurt am Main": "https://www.sankt-georgen.de/studium/hinweise-fuer-internationale-studierende-und-antrag-auf-zulassung/",
  "Friedrich-Schiller-Universität Jena": "https://www.uni-jena.de/en/25500/application",
  "Universität Mannheim": "https://www.uni-mannheim.de/en/academics/coming-to-mannheim/exchange-students/application/",
  "Universität Osnabrück": "https://www.uni-osnabrueck.de/en/studying/our-study-programs/exchange-studies-at-osnabrueck-university",
  "Universität Passau": "https://uni-passau.de/en/incoming-exchange-students",
  "Universität Stuttgart": "https://www.uni-stuttgart.de/en/study/application/international-non-degree/erasmus/",
  "Private Pädagogische Hochschule Augustinum": "https://pph-augustinum.at/internationales/incomings/",
  "Fachhochschule Wiener Neustadt": "https://www.fhwn.ac.at/en/international/incomings",
  // VIVES University: vives.be da 403 a los bots; sin enlace hasta confirmarlo.

  // ── Fase 2 Loyola, tanda 3 ─────────────────────────────
  // Universidade de Aveiro: ua.pt es una SPA; se enlaza la guía de entrantes.
  "Universidade de Aveiro": "https://api-portal.ua.pt/api/v1/file/89434",
  "Universidade de Trás-os-Montes e Alto Douro": "https://www.utad.pt/grim/en/home/erasmus-en/",
  "Vysoká škola báňská – Technická univerzita Ostrava": "https://www.vsb.cz/en/study/exchange-students/erasmus-plus/admission-requirements-and-application-procedure",
  "Univerzita Tomáše Bati ve Zlíně": "https://www.utb.cz/en/university/international/students/exchange-students/incoming-students/application/",
  "Umeå universitet": "https://www.umu.se/en/education/application-and-admission/future-exchange-students/",
  "FHNW Fachhochschule Nordwestschweiz": "https://www.fhnw.ch/en/business/degree-programmes/international/offers-for-incoming-students",
  "Rheinisch-Westfälische Technische Hochschule Aachen": "https://www.rwth-aachen.de/exchange-students",
  "Otto-Friedrich-Universität Bamberg": "https://www.uni-bamberg.de/en/studies/exchange-students-eg-erasmus/",
  "Rheinische Friedrich-Wilhelms-Universität Bonn": "https://www.uni-bonn.de/en/studying/international-students/exchange-students/erasmus-program/erasmus-study-in-bonn",
  // Nottingham Trent University: ntu.ac.uk da 403 a los bots; sin enlace hasta confirmarlo.

  // ── Fase 2 Loyola, tanda 2 ─────────────────────────────
  "Universität Regensburg": "https://www.uni-regensburg.de/en/international/coming-to-regensburg/exchange-programs/application",
  "Julius-Maximilians-Universität Würzburg": "https://www.uni-wuerzburg.de/en/international/studying-in-wuerzburg/exchange-students/before-arrival-exchange-students/living/",
  "Thomas More Mechelen-Antwerpen": "https://thomasmore.be/en/faq-exchange-students",
  "Debreceni Egyetem": "https://internationaloffice.unideb.hu/en/erasmus-key-data",
  // UTBM: su página de entrantes daba 404 el 22-11-2026; sin enlace hasta confirmarla.
  "Università degli Studi del Sannio": "https://www.unisannio.it/studente/studente-erasmus/incoming",
  "Università Carlo Cattaneo - LIUC": "https://www.liuc.it/wp-content/uploads/Brochure_International-Student-guide-2026.pdf",
  "Norges Handelshøyskole": "https://www.nhh.no/en/incoming-exchange/",
  "Hogeschool van Arnhem en Nijmegen": "https://www.hanuniversity.com/en/study-and-living/studying-at-han/exchange-programs/",
  // HZ University of Applied Sciences: no se ha localizado su página de entrantes (22-11-2026); sin enlace hasta confirmarla.
  "University of Delaware": "https://udel.edu/academics/global/study-abroad/exchange-ud",
  "Creighton University": "https://www.creighton.edu/geo/internationalstudents/exchangestudents",
  "Utica University": "https://www.utica.edu/academic/international/Utica_Exchange_Student_Fact_Sheet.pdf",
  "Konkuk University": "https://www.konkuk.ac.kr/oiaeng/18828/subview.do",
  "Sogang University": "https://inbound.sogang.ac.kr/inbound/1930/subview.do",
  "Sophia University": "https://piloti.sophia.ac.jp/eng/studyabroad/exchangeprograms/application_info/qualification/",
  "Fu Jen Catholic University": "https://iscoie.fju.edu.tw/teachingServicesEN.jsp?labelID=17",
  "Australian Catholic University": "https://www.acu.edu.au/international-students/study-abroad-and-exchange/how-to-apply",
  "XIM University": "https://xim.edu.in/wp-content/uploads/2023/02/IRC-Factsheet-2022-23.pdf",
  "XLRI – Xavier School of Management": "https://www.xlri.ac.in/isep",
  "University of Curaçao Dr. Moises da Costa Gomez": "https://uoc.cw/exchange-programs-erasmus/",

  // ── España (SICUE) ──
  "Universidad de Deusto": "https://www.deusto.es/es/inicio/internacional/movilidad-incoming",
  "Begoñako Andra Mari (BAM)": "https://bam.eus/es/estudiante/informacion-academica/programas-de-movilidad",
  "Universidad de Salamanca": "https://becas.usal.es/sicue.htm",
  "Universidad Pontificia de Salamanca": "https://www.upsa.es/internacional/movilidad-internacional",
  "Universidad Pontificia Comillas": "https://www.comillas.edu/icade/red-internacional/incoming-exchange-students/",
  "Universidad Carlos III de Madrid": "https://uc3m.es/estudios/estudiantes-internacionales-uc3m-incoming",
  "Universidad Francisco de Vitoria": "https://www.ufv.es/informacion-sobre-movilidad-e-internacionalizacion/sicue-entrantes",
  "IQS (Universitat Ramon Llull)": "https://iqs.edu/es/iqs/campus-life/oficina-internacional/programas-de-movilidad",
  "CESAG (Universidad Pontificia Comillas)": "https://www.cesag.org/movilidad-estudiantil/sicue/",

  // ── España (SICUE), resto ──
  "Universidad de Deusto (campus de San Sebastián)": "https://www.deusto.es/es/inicio/internacional/movilidad-incoming",
  "Universidad de Burgos": "https://www.ubu.es/becas-de-movilidad/movilidad-nacional-sicue/sicue-alumnos",
  "Universidad de Extremadura (campus de Cáceres)": "https://sri.unex.es/convocatorias-vigentes-1/movilidad-entrante/",
  "Centro Universitario Sagrada Familia (SAFA), adscrito a la Universidad de Jaén": "https://magisterio.safa.edu/",
  "Universidad de Salamanca (Campus Viriato, Zamora)": "https://becas.usal.es/sicue_procedimiento.htm",
  "Universitat de Girona": "https://www.udg.edu/ca/internacional/would-you-like-to-come-to-the-udg",
  "Universidad de Salamanca (Ingeniería Industrial, Béjar)": "https://industriales.usal.es/estudiantes/#movilidad",
};

/**
 * Devuelve el enlace oficial de Erasmus de una universidad.
 * Si no hay entrada en el mapa, devuelve null y la ficha no pone enlace
 * (sin fuente oficial, sin enlace).
 */
export function getUniversityErasmusLink(universityName) {
  return UNIVERSITY_ERASMUS_LINKS[universityName] || null;
}
