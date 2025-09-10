import { Router } from "express"
import { createShortUrl, redirectToUrl, listShortUrls, getUrlStats } from "../controllers/urlController"

const router = Router()


router.post("/shorturls", createShortUrl)


router.get("/shorturls", listShortUrls)


router.get("/shorturls/:shortcode/stats", getUrlStats)


router.get("/:shortcode", redirectToUrl)

export default router
