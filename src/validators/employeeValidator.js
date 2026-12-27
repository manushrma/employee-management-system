const Joi = require('joi');

const createEmployeeSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  employeeId: Joi.string().required(),
  department: Joi.string().required(),
  designation: Joi.string().required(),
  salary: Joi.number().min(0).required(),
  phone: Joi.string().allow(''),
  address: Joi.string().allow(''),
  joiningDate: Joi.date(),
});

const updateEmployeeSchema = Joi.object({
  department: Joi.string(),
  designation: Joi.string(),
  salary: Joi.number().min(0),
  phone: Joi.string().allow(''),
  address: Joi.string().allow(''),
}).min(1);

module.exports = { createEmployeeSchema, updateEmployeeSchema };