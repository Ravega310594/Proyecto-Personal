import type { CatalogItem } from '../entities/CatalogItem';

export interface CatalogRepository {
  getAll(): Promise<CatalogItem[]>;
}