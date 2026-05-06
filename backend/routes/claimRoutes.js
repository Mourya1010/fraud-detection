const express = require("express");
const { submitClaim } = require("../controllers/claimController");

const router = express.Router();
router.post("/analyze", submitClaim);

module.exports = router;
