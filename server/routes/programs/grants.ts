import { keysToCamel } from "@/common/utils";
import express from "express";
import { db } from "@/db/db-pgp";

const grantsRouter = express.Router();
grantsRouter.use(express.json());

grantsRouter.get("/", async (req, res) => {
    const { active } = req.query;
    try {
        // Query database
        const data = await db.any(
            `SELECT * 
             FROM grants 
             WHERE ($1::boolean IS NULL OR active = $1)`, 
            [active === "true" ? true : active === "false" ? false : null]);
        res.status(200).json(keysToCamel(data.rows));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

grantsRouter.get("/:id", async (req, res) => {
    try {
        // Query database
        const data = await db.oneOrNone("SELECT * FROM grants WHERE id = $1", [req.params.id]);
        if (data.rows.length === 0) {
            return res.status(404).json({error:"Grant not found"});
        }
        res.status(200).json(keysToCamel(data.rows[0]));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

export { grantsRouter };
