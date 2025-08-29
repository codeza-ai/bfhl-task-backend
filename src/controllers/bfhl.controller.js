const { parseData } = require('../services/bfhl.service');
const { buildUserId, getEmail, getRoll } = require('../utils/user');
const { requestSchema } = require('../models/bfhl.model');

exports.bfhlPost = (req, res, next) => {
    try {
        const parsed = requestSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({ is_success: false, error: 'Invalid payload: expected { data: string[] }' });
        }
        const result = parseData(parsed.data.data);
        return res.status(200).json({
            is_success: true,
            user_id: buildUserId(),
            email: getEmail(),
            roll_number: getRoll(),
            ...result
        });
    } catch (err) {
        next(err);
    }
};