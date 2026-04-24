import express from "express";
import mysql from "mysql2";
import dotenv from "dotenv";
import Movie from "./models/movies_model";

dotenv.config();


const app = express();
const port = 3000;


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",
    database: "moviesdb"
});

db.connect((err) => {
    if (err) {
        console.log("DB connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

app.use(express.json());

// POST
app.post("/movies", async (req: any, res: any) => {
    const { title, releaseDate, duration, genre, language, certificate } = req.body;

    await Movie.create({ title, releaseDate, duration, genre, language, certificate });

});
//GET
app.get("/test", (req: any, res: any) => {

    console.log("TEST API WORKING ✅");
    res.send("Test successful");
});
// //PUT
// app.put("/movies/:id", (req, res) => {
//     const id = req.params.id;
//     const { name } = req.body;

//     const sql = "UPDATE movies SET name = ? WHERE id = ?";

//     db.query(sql, [name, id], (err, result) => {
//         if (err) {
//             return res.status(500).json({ msg: "Error updating" });
//         }

//         if (result.affectedRows === 0) {
//             return res.status(404).json({ msg: "movie not found" });
//         }

//         res.json({
//             msg: "movie updated"
//         });
//     });
// });
// // DELETE
// app.delete("/movies/:id", (req, res) => {
//     const id = req.params.id;

//     const sql = "DELETE FROM movies WHERE id = ?";

//     db.query(sql, [id], (err, result) => {
//         if (err) {
//             return res.status(500).json({ msg: "Error deleting" });
//         }

//         if (result.affectedRows === 0) {
//             return res.status(404).json({ msg: "movie not found" });
//         }

//         res.json({
//             msg: "movie deleted"
//         });
//     });
// });

// Start server
app.listen(port, () => {
    console.log(`http://localhost/${port} 🚀`);
});
