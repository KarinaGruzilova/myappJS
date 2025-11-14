// Поиск
const applySearch = (paintings, searchTerm) => {
    if (!searchTerm) return paintings;
    
    const search = searchTerm.toLowerCase();
    return paintings.filter(p => 
        p.title.toLowerCase().includes(search) ||
        p.artist.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
    );
};

// Фильтры
const applyFilters = (paintings, filters) => {
    let result = [...paintings];
    
    // Жанр
    if (filters.genre) {
        if (filters.genre.includes(',')) {
            const genres = filters.genre.split(',').map(g => g.trim().toLowerCase());
            result = result.filter(p =>
                p.genre.some(pg =>
                    genres.some(g => pg.toLowerCase().includes(g))
                )
            );
        } else if (filters.genre.includes('+')) {
            const genres = filters.genre.split('+').map(g => g.trim().toLowerCase());
            result = result.filter(p =>
                genres.every(g =>
                    p.genre.some(pg => pg.toLowerCase().includes(g))
                )
            );
        } else {
            const genre = filters.genre.toLowerCase();
            result = result.filter(p =>
                p.genre.some(g => g.toLowerCase().includes(genre))
            );
        }
    }
    
    // Художник
    if (filters.artist) {
        const artist = filters.artist.toLowerCase();
        result = result.filter(p => p.artist.toLowerCase().includes(artist));
    }
    
    // Избранное
    if (filters.featured) {
        const featured = filters.featured === 'true';
        result = result.filter(p => p.isFeatured === featured);
    }
    
    // Год
    if (filters.minYear || filters.maxYear) {
        const min = filters.minYear ? Number(filters.minYear) : 0;
        const max = filters.maxYear ? Number(filters.maxYear) : 9999;
        result = result.filter(p => p.year >= min && p.year <= max);
    }
    
    // Цена
    if (filters.minPrice || filters.maxPrice) {
        const min = filters.minPrice ? Number(filters.minPrice) : 0;
        const max = filters.maxPrice ? Number(filters.maxPrice) : 1000000;
        result = result.filter(p => p.price >= min && p.price <= max);
    }
    
    return result;
};

// Сортировка
const applySorting = (paintings, sortBy, sortOrder) => {
    const sorted = [...paintings];
    
    sorted.sort((a, b) => {
        let aValue, bValue;
        
        if (sortBy.includes('.')) {
            const parts = sortBy.split('.');
            aValue = a[parts[0]][parts[1]];
            bValue = b[parts[0]][parts[1]];
        } else {
            aValue = a[sortBy];
            bValue = b[sortBy];
        }
        
        if (typeof aValue === 'string') {
            aValue = aValue.toLowerCase();
            bValue = bValue.toLowerCase();
        }
        
        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });
    
    return sorted;
};

// Пагинация
const applyPagination = (paintings, page, limit) => {
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const start = (pageNum - 1) * limitNum;
    const end = start + limitNum;
    
    return {
        data: paintings.slice(start, end),
        pagination: {
            currentPage: pageNum,
            totalPages: Math.ceil(paintings.length / limitNum),
            itemsPerPage: limitNum,
            totalItems: paintings.length,
            hasNextPage: end < paintings.length,
            hasPrevPage: start > 0
        }
    };
};

module.exports = {
    applySearch,
    applyFilters,
    applySorting,
    applyPagination
};
