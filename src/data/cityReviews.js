/**
 * CITY_REVIEWS — MAbroad
 *
 * Fecha (AAAA-MM-DD) de la última revisión de los datos de cada ficha: la de
 * la tanda de verificación cerrada en VERIFICACION.md en la que entró esa
 * ciudad (no la del build ni la del último commit, que cambian con cualquier
 * ajuste de código). La ficha la enseña como «Datos revisados el …».
 *
 * Una ciudad que aún no ha pasado por una tanda NO va aquí: su ficha no
 * enseña ninguna fecha (nunca una inventada).
 *
 * Al cerrar una tanda (o crear una ficha nueva ya verificada), añade o cambia
 * aquí la fecha de sus ciudades. tests/reviews.test.mjs comprueba que cada
 * slug existe y que la fecha es válida y no está en el futuro.
 */

const T = (date, slugs) => Object.fromEntries(slugs.split(" ").map((s) => [s, date]));

export const CITY_REVIEWS = {
  // Tandas 1–6 (10-11-2026)
  ...T("2026-11-10", "lisboa oporto berlin paris praga budapest varsovia cracovia viena amsterdam bruselas munich lyon turin napoles padua coimbra copenhague dublin estocolmo helsinki lovaina gante utrecht groningen rotterdam"),
  // Tandas 7–8 (11-11-2026). Rosenheim: falta lo local (ver «Pendiente de Miguel»).
  ...T("2026-11-11", "la-haya maastricht hamburgo colonia heidelberg friburgo leipzig dresde tubinga rosenheim"),
  // Tandas 9–13 y 13b (fuente del coste de Bolonia, Roma, Milán y Florencia, tanda 1) (13-11-2026)
  ...T("2026-11-13", "bolonia roma milan florencia toulouse burdeos nantes montpellier marsella lille estrasburgo grenoble rennes venecia pisa siena bari genova perugia trieste parma bergamo ferrara urbino lecce catania palermo cagliari verona"),
  // Tandas Loyola A y B, con el cierre de la revisión pendiente (15-11-2026)
  ...T("2026-11-15", "caserta covilha cosenza modena trento pavia braganza newcastle geel kleve"),
  // Fase 2 Loyola, tandas 1 y 2 (22-11-2026)
  ...T("2026-11-22", "luneburgo odense angers campobasso salerno tetovo enschede santarem erfurt gotinga ratisbona wurzburgo malinas belfort debrecen benevento castellanza bergen arnhem flesinga"),
  // Fase 2 Loyola, tanda 3 (23-11-2026)
  ...T("2026-11-23", "aveiro vila-real nottingham ostrava zlin umea brugg aquisgran bamberg bonn"),
  // Fase 2 Loyola, tanda 4 (23-11-2026)
  ...T("2026-11-23", "bremen francfort jena mannheim osnabruck passau stuttgart graz wiener-neustadt cortrique"),
  // Fase 2 Loyola, tanda 5 (26-11-2026)
  ...T("2026-11-26", "diepenbeek namur limasol roskilde nitra presov kuopio rovaniemi clermont-ferrand el-havre"),
  // Fase 2 Loyola, tanda 6 (27-11-2026)
  ...T("2026-11-27", "ruan limerick waterford eindhoven zwolle rzeszow viseu olomouc orebro trollhattan"),
  // Fase 2 Loyola, tanda 7 (27-11-2026)
  ...T("2026-11-27", "aberystwyth bradford hatfield leicester portsmouth fortaleza sao-leopoldo cali leon-mexico puebla"),
  // Fase 2 Loyola, tanda 8 (27-11-2026)
  ...T("2026-11-27", "tijuana torreon bufalo cincinnati erie flint jacksonville laredo lock-haven milwaukee"),
  // Fase 2 Loyola, tanda 9 (27-11-2026)
  ...T("2026-11-27", "newark omaha syracuse utica seul busan tokio taipei manila sidney"),
  // Fase 2 Loyola, tanda 10 (27-11-2026)
  ...T("2026-11-27", "bhubaneswar chennai jamshedpur uagadugu abiyan fianarantsoa rabat tegucigalpa caracas willemstad"),
  // Tandas de verificación 14–16 (05-12-2026)
  ...T("2026-12-05", "braga atenas salonica wroclaw gdansk poznan katowice brno bratislava pecs liubliana zagreb split tallin riga"),
  // Tandas de verificación 17–19 (05-12-2026)
  ...T("2026-12-05", "vilna kaunas bucarest cluj-napoca sofia oslo reikiavik lund uppsala malmo gotemburgo aarhus turku galway innsbruck"),
  // Destinos SICUE, primer grupo (24-12-2026)
  ...T("2026-12-24", "bilbao salamanca madrid barcelona palma"),
  // Destinos SICUE, resto (24-12-2026)
  ...T("2026-12-24", "san-sebastian burgos caceres ubeda zamora girona bejar"),
  // Destinos de Loyola sin revisar (tarea/verificacion-loyola)
  ...T("2026-12-25", "londres glasgow ginebra zurich estambul nueva-york chicago los-angeles san-francisco miami nueva-orleans toronto montreal ciudad-de-mexico guadalajara lima la-paz quito bogota ciudad-de-panama ciudad-de-guatemala san-salvador montevideo buenos-aires cordoba-argentina santiago-de-chile rio-de-janeiro"),
  // Las demás fichas sin revisar (tarea/verificacion-resto)
  ...T("2026-12-25", "nicosia la-valeta edimburgo lausana manchester bristol liverpool leeds basilea berna boston washington austin seattle ann-arbor san-diego vancouver ottawa quebec monterrey cusco medellin cartagena-de-indias sao-paulo florianopolis san-jose-costa-rica santo-domingo asuncion"),
};
