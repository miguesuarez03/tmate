import { useState, useEffect, useRef, useId } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router";
import { searchCities, findBestCityMatch } from "../lib/cities";
import { IconLupa, IconPin } from "./icons";
import Flag from "./Flag";
import SuggestionList from "./SuggestionList";
import UniversitySearchSegment from "./university/UniversitySearchSegment";
import { useUniversity } from "../hooks/useUniversity";
import { useFloatingBelow, useScrollLock } from "../hooks/useFloatingBelow";
import { useIsMobile, MAX_SUGGESTIONS } from "../hooks/useIsMobile";

/**
 * Buscador de destinos. Las sugerencias (3 en móvil, 5 en escritorio) salen en
 * un desplegable justo debajo de la barra, en un portal (el hero lo
 * recortaría) y pegado a ella al deslizar; en móvil, con él abierto, la
 * página no se mueve. El desplegable de «Tu uni y grado» funciona igual.
 */
export default function SearchBar({ light = false, withUniversity = false }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef(null);
  const barRef = useRef(null);
  const listId = useId();
  const blurTimer = useRef(null);
  const navigate = useNavigate();
  const mobile = useIsMobile();
  const max = mobile ? MAX_SUGGESTIONS.mobile : MAX_SUGGESTIONS.desktop;

  // Modo «Mi universidad»: con universidad elegida, solo tus destinos. Las
  // ciudades SICUE solo salen si tu universidad tiene convenio allí.
  const uni = useUniversity();
  const include = uni.isIncluded;

  const suggestions = searchCities(query, max, include);
  // Con algo escrito la lista sale siempre: sin resultados, lo dice.
  const showList = focused && query.trim().length > 0;
  const pos = useFloatingBelow(barRef, showList);
  useScrollLock(showList && mobile && suggestions.length > 0);
  useEffect(() => setActive(-1), [query]);

  const handleSelect = (slug) => {
    navigate(`/city/${slug}`);
    setQuery("");
  };

  // La marcada con las flechas; si no, la más parecida (tolera errores
  // tipográficos y tildes, ej. "rama" encuentra "Roma"). Con un país o sin
  // resultados no se abre ninguna: se queda la lista a la vista.
  const handleSearch = () => {
    const city = suggestions[active] ?? findBestCityMatch(query, include);
    if (city) handleSelect(city.slug);
    else if (query.trim()) inputRef.current?.focus();
  };

  // Un país puede traer más ciudades de las que caben: la marcada, a la vista.
  const move = (next) => {
    setActive(next);
    document.getElementById(`${listId}-opt-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  const handleKey = (e) => {
    if (e.key === "ArrowDown" && suggestions.length) {
      e.preventDefault();
      move(Math.min(active + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp" && suggestions.length) {
      e.preventDefault();
      move(Math.max(active - 1, 0));
    } else if (e.key === "Enter") handleSearch();
    else if (e.key === "Escape") {
      setQuery("");
      inputRef.current?.blur();
    }
  };

  return (
    <div className="search-bar" ref={barRef}>
      <div className={`search-bar__inner${focused ? " search-bar__inner--focused" : ""}`}>
        <span className="search-bar__icon"><IconLupa size={18} /></span>
        <input
          ref={inputRef}
          className="search-bar__input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            clearTimeout(blurTimer.current);
            setFocused(true);
          }}
          onBlur={() => { blurTimer.current = setTimeout(() => setFocused(false), 160); }}
          onKeyDown={handleKey}
          placeholder="¿A dónde quieres ir?"
          aria-label="Buscar ciudad"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={active >= 0 ? `${listId}-opt-${active}` : undefined}
          enterKeyHint="search"
          autoComplete="off"
        />
        {/* Modo «Mi universidad», dentro de la barra (solo en la home). */}
        {withUniversity && <UniversitySearchSegment />}
        <button className="search-bar__btn" onClick={handleSearch}>
          Explorar →
        </button>
      </div>

      {showList && pos && createPortal(
        <div className="search-bar__dropdown" style={{ top: pos.top, left: pos.left, width: pos.width, maxHeight: pos.maxHeight }}>
          <SuggestionList
            id={listId}
            label="Ciudades sugeridas"
            empty={uni.filtering ? "No está entre tus destinos" : "No tenemos esa ciudad"}
            active={active}
            onHover={setActive}
            onPick={(item) => handleSelect(item.key)}
            items={suggestions.map((city) => ({
              key: city.slug,
              label: city.name,
              icon: <IconPin size={16} />,
              sub: <><Flag emoji={city.emoji} /> {city.country}</>,
            }))}
          />
        </div>,
        document.body
      )}
    </div>
  );
}
