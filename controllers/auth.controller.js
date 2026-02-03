const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
    const { name, email, password, role } = req.body;
    const hashed = bcrypt.hashSync(password, 10);

    db.query(
        "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
        [name, email, hashed, role],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Registered successfully" });
        }
    );
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=?",
        [email],
        (err, result) => {
            if (err || result.length === 0)
                return res.status(401).json({ message: "User not found" });

            const valid = bcrypt.compareSync(password, result[0].password);
            if (!valid)
                return res.status(401).json({ message: "Invalid password" });

            const token = jwt.sign(
                { id: result[0].id, role: result[0].role },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );

            res.json({ token, role: result[0].role });
        }
    );
};
