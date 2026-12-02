// middleware/validate.js — re-export validasi (server-side) + helper request.
import { validateModule, validateCredentials, isEmail, trim } from "../utils/validate.js";

export { validateModule, validateCredentials, isEmail, trim };

// helper: parse body lalu simpan req.body (dipakai di handler)
export async function withBody(req, parseBody) {
  req.body = await parseBody(req);
  return req.body;
}
