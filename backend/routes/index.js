const router = require('express').Router();
const healthController = require('../controllers/healthController');

router.get('/health', healthController.getHealth);
router.get('/community', healthController.getCommunityInfo);

module.exports = router;
