import React from 'react';
import { FilterOptions, BookFormat } from '../../types';


interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  authors: string[];
}

export const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange, authors }) => {
  const formatOptions: BookFormat[] = ['Paperback', 'Hardcover', 'eBook'];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-amber-100">
      <h3 className="font-serif text-lg font-bold text-amber-900 mb-4">Filters</h3>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Price Range</label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="30"
            value={filters.priceRange[1]}
            onChange={(e) =>
              onFilterChange({
                ...filters,
                priceRange: [filters.priceRange[0], Number(e.target.value)],
              })
            }
            className="w-full"
          />
          <div className="text-sm text-gray-600">
            ${filters.priceRange[0].toFixed(2)} - ${filters.priceRange[1].toFixed(2)}
          </div>
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Minimum Rating</label>
        <select
          value={filters.minRating}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              minRating: Number(e.target.value),
            })
          }
          className="w-full px-3 py-2 border border-amber-200 rounded bg-cream focus:outline-none focus:border-amber-400"
        >
          <option value="0">All Ratings</option>
          <option value="4">4+ Stars</option>
          <option value="4.5">4.5+ Stars</option>
          <option value="5">5 Stars</option>
        </select>
      </div>

      {/* Format */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Format</label>
        <div className="space-y-2">
          {formatOptions.map((format) => (
            <label key={format} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.selectedFormats.includes(format)}
                onChange={(e) => {
                  const newFormats = e.target.checked
                    ? [...filters.selectedFormats, format]
                    : filters.selectedFormats.filter((f) => f !== format);
                  onFilterChange({ ...filters, selectedFormats: newFormats });
                }}
                className="w-4 h-4 accent-amber-600"
              />
              <span className="text-sm text-gray-700">{format}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Authors */}
      {authors.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Authors</label>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {authors.slice(0, 6).map((author) => (
              <label key={author} className="flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="checkbox"
                  checked={filters.selectedAuthors.includes(author)}
                  onChange={(e) => {
                    const newAuthors = e.target.checked
                      ? [...filters.selectedAuthors, author]
                      : filters.selectedAuthors.filter((a) => a !== author);
                    onFilterChange({ ...filters, selectedAuthors: newAuthors });
                  }}
                  className="w-4 h-4 accent-amber-600"
                />
                <span className="text-gray-700">{author}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
