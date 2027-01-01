import { keysToCamel } from "@/common/utils";
import express from "express";
import { db } from "@/db/db-pgp";

const programGrantsRouter = express.Router();
programGrantsRouter.use(express.json());

programGrantsRouter.post("/", async (req, res) => {
    try {
        // Destructure req.body
        const { programId, grantId } = req.body ?? {};
        if (!programId || !grantId) {
            return res.status(400).json({error:"programId or grantId is missing"});
        }
        const data = await db.one(
            `INSERT INTO program_grants (program_id, grant_id)
            VALUES ($1, $2)
            RETURNING *`,
            [programId, grantId]
        );

        res.status(200).json(keysToCamel(data));
    } catch (err) {
        if (err.code === "23505") {
            return res.status(409).json({error:"Grant is already in this program"});
        }
        if (err.code === "23503") {
            return res.status(400).json({error:"Grant / program does not exist"});
        }
        res.status(500).send(err.message);
    }
});


programGrantsRouter.get("/", async (req, res) => {
    const { programId, grantId } = req.query;

    try {
        // Query database
        const data = await db.any(
            `SELECT pg.program_id, pg.grant_id,
                g.sponsor, g.name, g.amount, g.status,
                g.active
             FROM program_grants pg
             JOIN grants g ON g.id = pg.grant_id
             WHERE ($1::integer IS NULL OR pg.program_id = $1)
             AND ($2::varchar IS NULL OR pg.grant_id = $2)`, 
            [programId || null, grantId || null]);
        res.status(200).json(keysToCamel(data));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

programGrantsRouter.delete("/:programId/:grantId", async (req, res) => {
    const programId = req.params.programId;
    const grantId = req.params.grantId;
    try{
        const data = await db.oneOrNone(
            `DELETE FROM program_grants
            WHERE program_id = $1 AND grant_id = $2
            RETURNING *`,
            [programId, grantId]
        )
        if(!data) {
            return res.status(404).json({error:"programId / grantId pairing does not exist"});
        }
        res.status(200).json(keysToCamel(data));
    } catch (err) {
        res.status(500).send(err.message);
    }
})

export { programGrantsRouter };
