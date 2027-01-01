import { keysToCamel } from "@/common/utils";
import express from "express";
import { db } from "@/db/db-pgp";

const programGrantRouter = express.Router();
programGrantRouter.use(express.json());

programGrantRouter.post("/", async (req, res) => {
    try {
        // Destructure req.body
        const { programId, grantId } = req.body ?? {};
        if (!programId || !grantId) {
            return res.status(404).json({error:"programId or grantId is missing"});
        }
        const data = await db.query(
            `INSERT INTO program_grants (program_id, grantId)
            VALUES ($1, $2)`,
            [programId, grantId]
        );

        res.status(200).json(keysToCamel(data));
    } catch (err) {
        res.status(500).send(err.message);
    }
});


programGrantRouter.get("/", async (req, res) => {
    const { programId, grantId } = req.query;

    try {
        // Query database
        const data = await db.query(
            `SELECT pg.program_id, pg.grantId,
                g.sponsor, g.name, g.amount, g.status,
                g.active
             FROM program_people pg
             JOIN grants g ON p.id = pg.grantId
             WHERE ($1::integer IS NULL OR pg.programId = $1)
             AND ($2::varchar IS NULL OR pg.grantId = $2)`, 
            [programId || null, grantId || null]);
        res.status(200).json(keysToCamel(data.rows));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

programGrantRouter.delete("/:programId/:grantId", async (req, res) => {
    const programId = req.params.programId;
    const grantId = req.params.grantId;
    try{
        const data = await db.query(
            `DELETE FROM program_people
            WHERE program_id = $1 AND grantId = $2`,
            [programId, grantId]
        )
        if(data.rows.length === 0) {
            return res.status(404).json({error:"programId / grantId pairing does not exist"});
        }
    } catch (err) {
        res.status(500).send(err.message);
    }
})

export { programGrantRouter };
