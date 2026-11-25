import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "temp-email-pages",
		compatibilityDate: "2024-05-13",
		env: {
			BACKEND: bindings.worker({
				worker: "cloudflare_temp_email",
			}),
		},
	},
});
