import type { ChangeEvent } from 'react';
import './SearchBar.scss';

interface SearchBarProps {
  searchText: string;
  onSearchChange: (searchText: string) => void;
}

function SearchBar({ searchText, onSearchChange }: SearchBarProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onSearchChange(event.target.value);
  }

  return (
    <search className="search-bar">
      {/* POR QUÉ: el label existe para el lector de pantalla aunque no se vea. */}
      <label htmlFor="kaomoji-search" className="visually-hidden">
        Buscar kaomojis
      </label>
      <span className="search-bar__prompt" aria-hidden="true">
        &gt;
      </span>
      <input
        id="kaomoji-search"
        className="search-bar__input"
        type="search"
        value={searchText}
        onChange={handleChange}
        placeholder="Busca un kaomoji… (prueba: gato, café, bug)"
        autoComplete="off"
        spellCheck={false}
      />
    </search>
  );
}

export default SearchBar;
