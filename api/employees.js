import express from "express";
import employees, {
  addEmployee,
  getEmployeeId,
  getRandomEmployee,
} from "#db/employees";
const empRouter = express.Router();
export default empRouter;

empRouter
  .route("/")
  .get((req, res) => {
    return res.status(200).send(employees);
  })
  .post((req, res) => {
    if (!req.body) return res.status(400).send("Request must have a body.");

    const { name } = req.body;
    console.log(req.body);
    if (!name) return res.status(400).send("Must include a name.");
    const employee = addEmployee(name);
    res.status(201).send(employee);
  });

empRouter.route("/random").get((req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

empRouter.route("/:id").get((req, res) => {
  const { id } = req.params;

  const employee = getEmployeeId(+id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  return res.status(200).send(employee);
});
