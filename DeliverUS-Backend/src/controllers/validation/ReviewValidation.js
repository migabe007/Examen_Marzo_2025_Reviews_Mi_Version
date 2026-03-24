import { check } from 'express-validator'

const create = [
  check('stars').exists().isInt({ min: 0, max: 5 }).toInt(),
  check('body').optional({ checkNull: true, checkFalsy: true }).isString().trim(),
  check('restaurantId').exists().isInt({ min: 1 }).toInt(),
  check('customerIf').exists().isInt({ min: 1 }).toInt()
]

const update = [
  check('stars').exists().isInt({ min: 0, max: 5 }).toInt(),
  check('body').optional({ checkNull: true, checkFalsy: true }).isString().trim(),
  check('restaurantId').exists().isInt({ min: 1 }).toInt(),
  check('customerIf').exists().isInt({ min: 1 }).toInt()
]

export { create, update }
