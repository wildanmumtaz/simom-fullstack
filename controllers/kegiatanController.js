import { makeCrudController } from "./crudFactory.js";
import * as Kegiatan from "../models/Kegiatan.js";
export const kegiatan = makeCrudController({ slug: "kegiatan", tableKey: "kegiatan", model: Kegiatan });
