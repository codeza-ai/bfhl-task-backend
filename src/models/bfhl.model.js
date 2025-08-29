const { z } = require('zod');
const requestSchema = z.object({
    data: z.array(z.any())
});

module.exports = { requestSchema };