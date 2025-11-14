const paintingsData = require('../data/paintingsData');
const { ERROR_TYPES, sendError } = require('../utils/errors');
const { applySearch, applyFilters, applySorting, applyPagination } = require('../utils/paintingUtils');

const getAllPaintings = (req, res) => {
    try {
        const { page = 1, limit = 10, search, genre, artist, minYear, maxYear, minPrice, maxPrice, featured, sortBy = 'title', sortOrder = 'asc' } = req.query;
        
        let paintingsList = applySearch(paintingsData, search);
        paintingsList = applyFilters(paintingsList, { genre, artist, minYear, maxYear, minPrice, maxPrice, featured });
        paintingsList = applySorting(paintingsList, sortBy, sortOrder);
        
        const paginatedResult = applyPagination(paintingsList, page, limit);
        
        // Информация о фильтрах
        const allGenres = [...new Set(paintingsData.flatMap(p => p.genre))];
        const allArtists = [...new Set(paintingsData.map(p => p.artist))];
        const minYearAll = Math.min(...paintingsData.map(p => p.year));
        const maxYearAll = Math.max(...paintingsData.map(p => p.year));
        const minPriceAll = Math.min(...paintingsData.map(p => p.price).filter(p => p > 0));
        const maxPriceAll = Math.max(...paintingsData.map(p => p.price));
        
        res.json({
            success: true,
            pagination: paginatedResult.pagination,
            filters: {
                applied: req.query,
                available: {
                    genres: allGenres,
                    artists: allArtists,
                    years: { min: minYearAll, max: maxYearAll },
                    prices: { min: minPriceAll, max: maxPriceAll }
                }
            },
            data: paginatedResult.data
        });
        
    } catch (error) {
        console.error('Ошибка:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Ошибка при получении картин');
    }
};

const getPainting = (req, res) => {
    try {
        const id = Number(req.params.id);
        const painting = paintingsData.find(p => p.id === id);
        
        if (!painting) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картина #${id} не найдена`);
        }
        
        res.json({
            success: true,
            data: painting
        });
        
    } catch (error) {
        console.error('Ошибка:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Ошибка при поиске картины');
    }
};

const getTotalCount = (req, res) => {
    try {
        res.json({
            success: true,
            totalPaintings: paintingsData.length
        });
    } catch (error) {
        console.error('Ошибка:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Ошибка при подсчете картин');
    }
};

const getPaintingsByGenre = (req, res) => {
    try {
        const genre = req.params.genre.toLowerCase();
        const foundPaintings = paintingsData.filter(p => 
            p.genre.some(g => g.toLowerCase().includes(genre))
        );
        
        if (foundPaintings.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, `Картины жанра "${genre}" не найдены`);
        }
        
        res.json({
            success: true,
            count: foundPaintings.length,
            genre: genre,
            data: foundPaintings
        });
        
    } catch (error) {
        console.error('Ошибка:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Ошибка при поиске по жанру');
    }
};

const getFeaturedPaintings = (req, res) => {
    try {
        const featured = paintingsData.filter(p => p.isFeatured);
        
        if (featured.length === 0) {
            return sendError(res, ERROR_TYPES.NOT_FOUND, 'Избранные картины не найдены');
        }
        
        res.json({
            success: true,
            count: featured.length,
            data: featured
        });
        
    } catch (error) {
        console.error('Ошибка:', error);
        sendError(res, ERROR_TYPES.SERVER_ERROR, 'Ошибка при поиске избранных картин');
    }
};

module.exports = {
    getAllPaintings,
    getPainting,
    getTotalCount,
    getPaintingsByGenre,
    getFeaturedPaintings
};



