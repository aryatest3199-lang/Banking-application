const express = require('express');
const router = express.Router();
const controller = require('./user.controller');

const upload = require('../../middlewares/upload'); // 👈 add this for uploading pics


router.get('/', controller.getUsers);


router.post(
  '/register',
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "aadhaarFile", maxCount: 1 },
    { name: "panFile", maxCount: 1 },
    { name: "signature", maxCount: 1 },
    { name: "addressProof", maxCount: 1 },
  ]),
  controller.createUser
);

router.post("/login", controller.loginUser);

module.exports = router;
