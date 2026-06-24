import { Injectable, signal, computed } from '@angular/core';
import { SearchState, CategoryType, LevelType } from '../models/models';

@Injectable({ providedIn: 'root' })
export class SearchService {
  readonly state = signal<SearchState>({
    query: '',
    category: null,
    level: null,
    minPrice: null,
    maxPrice: null,
    sortBy: 'popular'
  });

  readonly hasActiveFilters = computed(() => {
    const s = this.state();
    return !!(s.query || s.category || s.level || s.minPrice !== null || s.maxPrice !== null);
  });

  setQuery(query: string): void {
    this.state.update(s => ({ ...s, query }));
  }

  setCategory(category: CategoryType | null): void {
    this.state.update(s => ({ ...s, category }));
  }

  setLevel(level: LevelType | null): void {
    this.state.update(s => ({ ...s, level }));
  }

  setPriceRange(min: number | null, max: number | null): void {
    this.state.update(s => ({ ...s, minPrice: min, maxPrice: max }));
  }

  setSortBy(sortBy: SearchState['sortBy']): void {
    this.state.update(s => ({ ...s, sortBy }));
  }

  reset(): void {
    this.state.set({ query: '', category: null, level: null, minPrice: null, maxPrice: null, sortBy: 'popular' });
  }
}
