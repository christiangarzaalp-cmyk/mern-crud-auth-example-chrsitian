import {body} from 'express-validator';

export const registerValidator = [
    body('name'). trim().notEmpty().withMessage('name is required').isLength({min:2}).withMessage('name must have at least 2 characters'),
    body('email'). trim().notEmpty().withMessage('email is required').isEmail().withMessage('email must be valid').normalizeEmail(),
    body('password')
    .notEmpty()
    .withMessage('password is required')
    .isLength({ min: 8 })
    .withMessage('password must be at least 8 characters')
    .matches(/[A-Z]/)
    .withMessage('password must contain one uppercase character')
    .matches(/[0-9]/)
    .withMessage('password must contain one number')
];

export const loginValidation = [
    body('email').trim().notEmpty().withMessage('email is required').isEmail().withMessage('email must be valid').normalizeEmail(),
    body('password').notEmpty().withMessage('password is required')
];