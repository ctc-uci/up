import { keysToCamel } from "@/common/utils";
import express from "express";
import { db } from "@/db/db-pgp";

const programPeopleRouter = express.Router();
programPeopleRouter.use(express.json());

programPeopleRouter.post("/", async (req, res) => {
    try {
        // Destructure req.body
        const { programId, personId } = req.body ?? {};
        if (!programId || !personId) {
            return res.status(400).json({error:"programId or personId is missing"});
        }
        const data = await db.one(
            `INSERT INTO program_people (program_id, person_id)
            VALUES ($1, $2)
            RETURNING *`,
            [programId, personId]
        );

        res.status(200).json(keysToCamel(data));
    } catch (err) {
        if (err.code === "23505") {
            return res.status(409).json({error:"Person is already in this program"});
        }
        if (err.code === "23503") {
            return res.status(400).json({error:"Person / program does not exist"});
        }
        res.status(500).send(err.message);
    }
});


programPeopleRouter.get("/", async (req, res) => {
    const { programId, personId } = req.query;

    try {
        // Query database
        const data = await db.any(
            `SELECT pp.program_id, pp.person_id,
                p.kind, p.name, p.email, p.phone,
                p.trained, p.training_date, p.active
             FROM program_people pp
             JOIN people p ON p.id = pp.person_id
             WHERE ($1::integer IS NULL OR pp.program_id = $1)
             AND ($2::varchar IS NULL OR pp.person_id = $2)`, 
            [programId || null, personId || null]);
        res.status(200).json(keysToCamel(data));
    } catch (err) {
        res.status(500).send(err.message);
    }
});

programPeopleRouter.delete("/:programId/:personId", async (req, res) => {
    const programId = req.params.programId;
    const personId = req.params.personId;
    try{
        const data = await db.oneOrNone(
            `DELETE FROM program_people
            WHERE program_id = $1 AND person_id = $2
            RETURNING *`,
            [programId, personId]
        )
        if(!data) {
            return res.status(404).json({error:"programId / personId pairing does not exist"});
        }
    res.status(200).json(keysToCamel(data));
    } catch (err) {
        res.status(500).send(err.message);
    }
})

export { programPeopleRouter };
