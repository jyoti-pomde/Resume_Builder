const db = require("../config/db");

exports.createResume = (req, res) => {
    const {
        user_id,
        full_name,
        email,
        phone,
        skills,
        education,
        experience,
        projects,
        summary
    } = req.body;

    const sql = `
    INSERT INTO resumes
    (user_id, full_name, email, phone, skills, education, experience, projects, summary)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_id,
            full_name,
            email,
            phone,
            skills,
            education,
            experience,
            projects,
            summary
        ],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Resume creation failed"
                });
            }

            res.status(201).json({
                message: "Resume created successfully"
            });
        }
    );
};

exports.getResumeByUser = (req, res) => {
    const userId = req.params.userId;

    const sql = "SELECT * FROM resumes WHERE user_id = ?";

    db.query(sql, [userId], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Failed to fetch resumes"
            });
        }

        res.status(200).json(result);
    });
};

exports.updateResume = (req, res) => {
    const resumeId = req.params.id;

    const {
        full_name,
        email,
        phone,
        skills,
        education,
        experience,
        projects,
        summary
    } = req.body;

    const sql = `
    UPDATE resumes 
    SET full_name=?, email=?, phone=?, skills=?, education=?, 
    experience=?, projects=?, summary=?
    WHERE id=?
    `;

    db.query(
        sql,
        [
            full_name,
            email,
            phone,
            skills,
            education,
            experience,
            projects,
            summary,
            resumeId
        ],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({
                    message: "Resume update failed"
                });
            }

            res.status(200).json({
                message: "Resume updated successfully"
            });
        }
    );
};

exports.deleteResume = (req, res) => {
    const resumeId = req.params.id;

    const sql = "DELETE FROM resumes WHERE id = ?";

    db.query(sql, [resumeId], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Resume deletion failed"
            });
        }

        res.status(200).json({
            message: "Resume deleted successfully"
        });
    });
};