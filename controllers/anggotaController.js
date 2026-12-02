import { makeCrudController } from "./crudFactory.js";
import * as Anggota from "../models/Anggota.js";
export const anggota = makeCrudController({ slug: "anggota", tableKey: "anggota", model: Anggota });
