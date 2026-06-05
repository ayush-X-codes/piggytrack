import { router } from "./router.js"

window.addEventListener("popstate", router)

window.addEventListener("DOMContentLoaded", () => {
    router()
})