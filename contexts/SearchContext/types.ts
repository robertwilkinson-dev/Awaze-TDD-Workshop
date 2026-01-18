export type SearchTransformerResult = {
  id: number;
  name: string;
  types: string[];
  image: string;
}

export type UseQuerySearchResult = {
  data: SearchTransformerResult | null;
  pending: boolean;
  error: Error | null;
}

export type UseSearch = UseQuerySearchResult & {
  updateQuery: (newQuery: string) => void
}