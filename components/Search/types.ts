import { ChangeEvent } from 'react';

export type SearchViewProps = {
    handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => void
}