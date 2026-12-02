import { makeCrudController } from "./crudFactory.js";
import * as Proker from "../models/Proker.js";
export const proker = makeCrudController({ slug: "program-kerja", tableKey: "proker", model: Proker });
