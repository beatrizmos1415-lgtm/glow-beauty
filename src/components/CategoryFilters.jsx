const categories = ['Todos', 'Rosto', 'Olhos', 'Lábios']

export default function CategoryFilters({
  selectedCategory,
  onSelectCategory
}) {
  return (
    <div className="category-filters">
      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category
              ? 'category active'
              : 'category'
          }
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}