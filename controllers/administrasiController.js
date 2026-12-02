import { makeCrudController } from "./crudFactory.js";
import * as Administrasi from "../models/Administrasi.js";
export const administrasi = makeCrudController({ slug: "administrasi", tableKey: "administrasi", model: Administrasi });
