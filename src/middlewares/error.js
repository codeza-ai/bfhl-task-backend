const notFound = (req, res, next) => {
    res.status(404).json({ is_success: false, error: 'Route not found' });
};
const errorHandler = (err, req, res, next) => {
    console.error(err);
    res.status(500).json({ is_success: false, error: 'Internal Server Error' });
};

module.exports = { notFound, errorHandler };