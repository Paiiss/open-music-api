const { InvariantError } = require('../exceptions');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
      throw new InvariantError(error.details[0].message);
    }

    next();
  };
};

module.exports = validate;
