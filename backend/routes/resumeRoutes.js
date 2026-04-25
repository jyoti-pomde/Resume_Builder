const express = require("express");
const router = express.Router();

const {
    createResume,
    getResumeByUser,
    updateResume,
    deleteResume
} = require("../controllers/resumeController");

router.post("/create", createResume);
router.get("/user/:userId", getResumeByUser);
router.put("/update/:id", updateResume);
router.delete("/delete/:id",deleteResume);

module.exports = router;