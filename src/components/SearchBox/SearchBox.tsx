import css from './SearchBox.module.css';
import {useDebouncedCallback} from 'use-debounce';

interface SearchBoxProps {
    onChange: (value: string) => void
}

export default function SearchBox({onChange}: SearchBoxProps) {
    const handleSearch = useDebouncedCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => onChange(event.target.value.trim()),
        300
    );

    return (
        <input
            className={css.input}
            type="text"
            name="searchQuery"
            autoComplete="off"
            onChange={handleSearch}
            placeholder="Search..."
            autoFocus
        />
    );
}