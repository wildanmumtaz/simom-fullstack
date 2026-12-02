import { makeCrudController } from "./crudFactory.js";
import * as Keuangan from "../models/Keuangan.js";
export const keuangan = makeCrudController({ slug: "keuangan", tableKey: "keuangan", model: Keuangan });
