const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const validate = require('../middleware/validate');
const { createEmployeeSchema, updateEmployeeSchema } = require('../validators/employeeValidator');
const ctrl = require('../controllers/employeeController');

router.use(auth);

router.get('/me', role('admin', 'hr', 'employee'), ctrl.myProfile);
router.post('/', role('admin', 'hr'), validate(createEmployeeSchema), ctrl.create);
router.get('/', role('admin', 'hr'), ctrl.list);
router.get('/:id', role('admin', 'hr'), ctrl.getOne);
router.put('/:id', role('admin', 'hr'), validate(updateEmployeeSchema), ctrl.update);
router.delete('/:id', role('admin'), ctrl.remove);

module.exports = router;