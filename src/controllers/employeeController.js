const User = require('../models/User');
const Employee = require('../models/Employee');

exports.create = async (req, res, next) => {
  try {
    const { name, email, password, employeeId, department, designation, salary, phone, address, joiningDate } = req.body;
    const user = await User.create({ name, email, password, role: 'employee' });
    const employee = await Employee.create({
      user: user._id, employeeId, department, designation, salary, phone, address, joiningDate,
    });
    res.status(201).json({ employee });
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try {
    const { department, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (department) filter.department = department;
    const skip = (Number(page) - 1) * Number(limit);
    const [employees, total] = await Promise.all([
      Employee.find(filter).populate('user', 'name email role').skip(skip).limit(Number(limit)),
      Employee.countDocuments(filter),
    ]);
    res.json({ total, page: Number(page), limit: Number(limit), data: employees });
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('user', 'name email role');
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json({ employee });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    res.json({ employee });
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    await User.findByIdAndDelete(employee.user);
    res.json({ message: 'Employee deleted' });
  } catch (err) { next(err); }
};

exports.myProfile = async (req, res, next) => {
  try {
    const employee = await Employee.findOne({ user: req.user._id }).populate('user', 'name email role');
    if (!employee) return res.status(404).json({ message: 'Profile not found' });
    res.json({ employee });
  } catch (err) { next(err); }
};