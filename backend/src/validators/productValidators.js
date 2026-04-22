import {body, param, query} from 'express-validator';

export const createProductValidation = [
    param('id').isMongoId().withMessage('product id must be a valid MongoDB id')
];

export const listProductsValidation = [
    query('page').optional.isInt({min:1}).withMessage('page must be a psitive integrer'),
    query('limit').optional.isInt({min:1, max:100}).withMessage('Limit must be between 1 and 100'),
    query('search').optional().isString().withMessage('search must be a string')
];

export const createProductValidator = [
    body('name').trim().notEmpty().withMessage('name is required').isLength({min:2, max:100}).withMessage('name must have between 2 and 100 characters'),
    body('description').trim().notEmpty().withMessage('description must be a string').isLength({min:5, max:500}).withMessage('description must have between 5 and 500 characters'),
    body('price').notEmpty().withMessage('price is required').isFloat({min:0}).withMessage('price must be greater than or equal to 0'),
    body('stock').notEmpty().withMessage('stock is required').isInt({min:0}).withMessage('stock must be a  integer >=0'),
];

export const updateProductValidation = [
    body('name').optional().trim().isLength({min:2, max:100}).withMessage('name must have between 2 and 100 characters'),
    body('description').optional().trim().isLength({min:5, max:500}).withMessage('description must have between 5 and 500 characters'),
    body('price').optional().isFloat({min:0}).withMessage('price must be greater than or equal to 0'),
    body('stock').optional().isInt({min:0}).withMessage('stock must be a  integer >=0')
];