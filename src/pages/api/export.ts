import { allPages } from "contentlayer/generated";
import type { NextApiHandler } from "next";
import { isExportAuthorized } from "../../utils/exportAuth";

const handler: NextApiHandler = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (!isExportAuthorized(process.env.EXPORT_ENDPOINT_PASSWORD, req.headers.authorization)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  res.status(200).json(allPages.map(page => ({ ...page, body: page.body.raw })));
};

export default handler;
