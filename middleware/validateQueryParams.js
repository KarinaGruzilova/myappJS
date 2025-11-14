const { ERROR_TYPES, sendError } = require('../utils/errors');

const validateQueryParams = (req, res, next) => {
    const query = req.query;
    
    // Проверяем page
    if (query.page && isNaN(Number(query.page))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Page должен быть числом');
    }
    
    // Проверяем limit
    if (query.limit && isNaN(Number(query.limit))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'Limit должен быть числом');
    }
    
    // Проверяем годы
    if (query.minYear && isNaN(Number(query.minYear))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minYear должен быть числом');
    }
    
    if (query.maxYear && isNaN(Number(query.maxYear))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'maxYear должен быть числом');
    }
    
    if (query.minYear && query.maxYear && Number(query.minYear) > Number(query.maxYear)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minYear не может быть больше maxYear');
    }
    
    // Проверяем цены
    if (query.minPrice && isNaN(Number(query.minPrice))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minPrice должен быть числом');
    }
    
    if (query.maxPrice && isNaN(Number(query.maxPrice))) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'maxPrice должен быть числом');
    }
    
    if (query.minPrice && query.maxPrice && Number(query.minPrice) > Number(query.maxPrice)) {
        return sendError(res, ERROR_TYPES.VALIDATION_ERROR, 'minPrice не может быть больше maxPrice');
    }

    next();
};

module.exports = validateQueryParams;