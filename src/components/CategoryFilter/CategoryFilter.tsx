import type { Category, CategoryFilterValue, Kaomoji } from '../../types/kaomoji';
import { countKaomojisByCategory } from '../../utils/countKaomojisByCategory';
import './CategoryFilter.scss';

interface CategoryFilterProps {
  categoryList: Category[];
  kaomojiList: Kaomoji[];
  selectedCategoryId: CategoryFilterValue;
  onCategoryChange: (categoryId: CategoryFilterValue) => void;
}

interface FilterButtonProps {
  label: string;
  count: number;
  isSelected: boolean;
  onSelect: () => void;
}

function FilterButton({ label, count, isSelected, onSelect }: FilterButtonProps) {
  const buttonClassName = isSelected
    ? 'category-filter__button category-filter__button--selected'
    : 'category-filter__button';

  return (
    <li className="category-filter__item">
      {/* POR QUÉ: `aria-pressed` le dice al lector de pantalla qué filtro
          está activo. Es un botón que se queda pulsado, no un enlace. */}
      <button
        type="button"
        className={buttonClassName}
        aria-pressed={isSelected}
        onClick={onSelect}
      >
        {label}
        <span className="category-filter__count">{count}</span>
      </button>
    </li>
  );
}

function CategoryFilter({
  categoryList,
  kaomojiList,
  selectedCategoryId,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    // POR QUÉ: un grupo y no un `nav`: estos botones filtran el contenido
    // de la página, no llevan a otras páginas.
    <div className="category-filter" role="group" aria-label="Filtrar por categoría">
      <ul className="category-filter__list">
        <FilterButton
          label="Todas"
          count={kaomojiList.length}
          isSelected={selectedCategoryId === 'all'}
          onSelect={() => onCategoryChange('all')}
        />
        {categoryList.map((category) => (
          <FilterButton
            key={category.id}
            label={category.name}
            count={countKaomojisByCategory(kaomojiList, category.id)}
            isSelected={selectedCategoryId === category.id}
            onSelect={() => onCategoryChange(category.id)}
          />
        ))}
      </ul>
    </div>
  );
}

export default CategoryFilter;
