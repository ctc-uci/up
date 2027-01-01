import { keysToCamel } from "@/common/utils";
import express from "express";
import { db } from "@/db/db-pgp";

const peopleRouter = express.Router();
peopleRouter.use(express.json());

peopleRouter.get("/", async (req, res) => {
    const { kind, active} = req.query;
    try {
        // Query database
        const data = await db.any(
            `SELECT * 
             FROM people 
             WHERE ($1::varchar IS NULL OR kind = $1)
             AND ($2::boolean IS NULL OR active = $2)`, 
            [kind === "mentor" || kind === "volunteer" ? kind : null, 
            active === "true" ? true : active === "false" ? false : null]);
        res.status(200).json(keysToCamel(data.rows));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

peopleRouter.get("/:id", async (req, res) => {
    try {
        // Query database
        const data = await db.oneOrNone("SELECT * FROM people WHERE id = $1", [req.params.id]);
        if (data.rows.length === 0) {
            return res.status(404).json({error:"Person not found"});
        }
        res.status(200).json(keysToCamel(data.rows[0]));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

export { peopleRouter };
